import { ISSUES, LABELS, MILESTONES } from './backlog-2027.mjs';

const TEMPLATE_REPO = 'UCSE-Programacion-2/proyecto-integrador-2027';

function parseArgs(argv) {
  const args = { repo: process.env.GITHUB_REPOSITORY || '', allowTemplate: false };
  for (let i = 0; i < argv.length; i++) {
    if (argv[i] === '--repo' && argv[i + 1]) {
      args.repo = argv[++i];
    } else if (argv[i] === '--allow-template') {
      args.allowTemplate = true;
    }
  }
  return args;
}

async function ghRequest(token, urlPath, { method = 'GET', body } = {}) {
  const res = await fetch(`https://api.github.com${urlPath}`, {
    method,
    headers: {
      Authorization: `Bearer ${token}`,
      Accept: 'application/vnd.github+json',
      'X-GitHub-Api-Version': '2022-11-28',
      'User-Agent': 'ucse-prog2-seed-issues',
      ...(body ? { 'Content-Type': 'application/json' } : {}),
    },
    body: body ? JSON.stringify(body) : undefined,
  });

  if (!res.ok) {
    const text = await res.text();
    throw new Error(`GitHub API ${method} ${urlPath} -> ${res.status}: ${text}`);
  }
  return res.status === 204 ? null : res.json();
}

async function ensureLabels(token, repo) {
  const existing = await ghRequest(token, `/repos/${repo}/labels?per_page=100`);
  const existingByName = new Map(existing.map((l) => [l.name.toLowerCase(), l]));

  for (const label of LABELS) {
    if (existingByName.has(label.name.toLowerCase())) {
      await ghRequest(token, `/repos/${repo}/labels/${encodeURIComponent(label.name)}`, {
        method: 'PATCH',
        body: { color: label.color, description: label.description },
      });
    } else {
      await ghRequest(token, `/repos/${repo}/labels`, {
        method: 'POST',
        body: label,
      });
    }
  }
  console.log(`Labels sincronizados (${LABELS.length}) en ${repo}.`);
}

async function ensureMilestones(token, repo) {
  const existing = await ghRequest(token, `/repos/${repo}/milestones?state=all&per_page=100`);
  const milestoneNumbers = new Map();

  for (const m of MILESTONES) {
    const found = existing.find((em) => em.title === m.title);
    if (found) {
      milestoneNumbers.set(m.key, found.number);
    } else {
      const created = await ghRequest(token, `/repos/${repo}/milestones`, {
        method: 'POST',
        body: {
          title: m.title,
          state: 'open',
          description: m.description,
          due_on: m.dueOn,
        },
      });
      milestoneNumbers.set(m.key, created.number);
    }
  }
  console.log(`Milestones sincronizados (${MILESTONES.length}) en ${repo}.`);
  return milestoneNumbers;
}

async function ensureIssues(token, repo, milestoneNumbers) {
  const existing = await ghRequest(token, `/repos/${repo}/issues?state=all&per_page=100`);
  const existingTitles = new Set(existing.filter((i) => !i.pull_request).map((i) => i.title));

  let createdCount = 0;
  for (const issue of ISSUES) {
    if (existingTitles.has(issue.title)) {
      continue;
    }
    await ghRequest(token, `/repos/${repo}/issues`, {
      method: 'POST',
      body: {
        title: issue.title,
        body: issue.body,
        milestone: milestoneNumbers.get(issue.milestone),
        labels: issue.labels,
      },
    });
    createdCount += 1;
  }
  console.log(`Issues creados: ${createdCount} (backlog total: ${ISSUES.length}) en ${repo}.`);
}

async function main() {
  const { repo, allowTemplate } = parseArgs(process.argv.slice(2));
  const token = process.env.GITHUB_TOKEN || process.env.GH_TOKEN;

  if (!repo) {
    console.error('Error: indicá --repo owner/name o definí GITHUB_REPOSITORY.');
    process.exit(1);
  }
  if (!token) {
    console.error('Error: falta GITHUB_TOKEN o GH_TOKEN en las variables de entorno.');
    process.exit(1);
  }
  if (repo === TEMPLATE_REPO && !allowTemplate) {
    console.log(`Omitiendo creación de issues en el repositorio plantilla (${TEMPLATE_REPO}).`);
    return;
  }

  await ensureLabels(token, repo);
  const milestoneNumbers = await ensureMilestones(token, repo);
  await ensureIssues(token, repo, milestoneNumbers);
}

main().catch((err) => {
  console.error('Error ejecutando seed-issues:', err);
  process.exit(1);
});
