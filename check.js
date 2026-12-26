const fs = require('node:fs');
const { setTimeout: wait } = require('node:timers/promises');
const yaml = require('js-yaml');
const { curl } = require('./vendor/upptime/request');

async function check(site) {
  const attempts = [];
  for (const delay of [0, 2000, 10000]) {
    if (delay) await wait(delay);
    const { httpCode, totalTime } = await curl(site);
    const ms = Math.round(totalTime * 1000);
    const status = !site.expectedStatusCodes.includes(httpCode) ? 'down'
      : ms > 60000 ? 'degraded' : 'up';
    attempts.push(httpCode ? `${httpCode} (${ms} ms)` : 'no response');
    if (status === 'up' || attempts.length === 3) {
      return `| ${site.name} | ${status} | ${attempts.join(' → ')} |`;
    }
  }
}

async function main() {
  const { sites } = yaml.load(fs.readFileSync('.upptimerc.yml', 'utf8'));
  if (sites.length !== 7 || new Set(sites.map(s => s.url)).size !== 7)
    throw new Error('Expected seven distinct sites');
  const group = process.argv[2];
  if (!['render', 'pages'].includes(group))
    throw new Error('Usage: node check.js render|pages');

  // Only verified GitHub Pages hosts may run every five minutes.
  const pages = new Set(['revoltz.cc', 'revoltz-agency.github.io']);
  const selected = sites.filter(site =>
    pages.has(new URL(site.url).hostname) === (group === 'pages'));
  if (!selected.length) throw new Error('No sites selected for ' + group);
  const rows = await Promise.all(selected.map(check));
  const report = ['| Site | Status | HTTP attempts |', '|---|---|---|', ...rows, ''].join('\n');
  console.log(report);
  if (process.env.GITHUB_STEP_SUMMARY)
    fs.appendFileSync(process.env.GITHUB_STEP_SUMMARY, report);
}

main().catch(error => {
  console.error(error);
  process.exitCode = 1;
});
