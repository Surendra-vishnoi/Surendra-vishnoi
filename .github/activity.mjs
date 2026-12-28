import { readFileSync, writeFileSync } from 'node:fs'
const owner = 'Surendra-vishnoi'
async function repositories() {
  const response = await fetch(`https://api.github.com/users/${owner}/repos?sort=pushed&per_page=100&type=owner`, {
    headers: { Authorization: `Bearer ${process.env.GITHUB_TOKEN}` }
  })
  if (!response.ok) throw Error(`GitHub returned ${response.status}`)
  return response.json()
}
const repos = process.argv[2]
  ? JSON.parse(readFileSync(process.argv[2], 'utf8').replace(/^\uFEFF/, ''))
  : await repositories()
const rows = repos.filter(r => !r.private && !r.fork && r.size && r.name !== owner && r.pushed_at)
  .slice(0,3).map(r => `- \`${r.pushed_at.slice(0,10)}\` [${r.name}](https://github.com/${owner}/${r.name}/commits)`)
const file = 'README.md'
const old = readFileSync(file,'utf8')
const region = /<!-- activity:start -->[\s\S]*?<!-- activity:end -->/
if (!rows.length || !region.test(old)) throw Error('Missing data or activity markers')
writeFileSync(file, old.replace(region, ['<!-- activity:start -->', ...rows, '<!-- activity:end -->'].join('\n')))
