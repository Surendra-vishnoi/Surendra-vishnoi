import {readFileSync, writeFileSync} from 'node:fs'

// Use the same public calendar and intensity levels displayed on the profile.
async function calendar() {
  const res = await fetch('https://github.com/users/Surendra-vishnoi/contributions')
  if (!res.ok) throw Error('Calendar HTTP ' + res.status)
  return res.text()
}
const html = process.argv[2] ? readFileSync(process.argv[2], 'utf8') : await calendar()
const days = [...html.matchAll(/<td\b[^>]*data-date="([\d-]+)"[^>]*data-level="([0-4])"/g)]
  .map(([,date,n])=>({date,level:Number(n)})).sort((a,b)=>a.date.localeCompare(b.date))
if (days.length < 360 || days.length > 371) throw Error('Unexpected contribution calendar')
const colors = ['#393e32','#717e51','#9ca962','#c9c777','#ffe09c']
const out = [`<svg xmlns="http://www.w3.org/2000/svg" width="772" height="138" viewBox="0 0 772 138">
<style>@media(prefers-reduced-motion:reduce){.snake{display:none}}</style>
<rect width="772" height="138" rx="13" fill="#23261f"/>`]
const offset = new Date(days[0].date).getUTCDay()
const route = ['23 80']
let y = 80
for(let col=0;col<53;col++){
  const x=17+col*14
  const targets=[]
  for(let row=0;row<7;row++){
    const day=days[col*7+row-offset]
    if(!day) continue
    const top=32+row*14
    if(day.date.endsWith('-01') && col<51){
      const month=new Date(day.date).toLocaleString('en',{month:'short',timeZone:'UTC'})
      out.push(`<text x="${x}" y="22" font-family="monospace" font-size="13" fill="#eae0bc">${month}</text>`)
    }
    out.push(`<rect x="${x}" y="${top}" width="12" height="12" rx="3" fill="${colors[day.level]}"/>`)
    if(day.level) targets.push(top+6)
  }
  // Turn toward each active day, taking the nearer end of the column first.
  if(y>80) targets.reverse()
  if(!targets.length && col%5===0) targets.push(col%10===0?52:108)
  route.push([x+6,y].join(' '))
  for(const target of targets){
    while(y!==target){
      y+=14*Math.sign(target-y)
      route.push([x+6,y].join(' '))
    }
  }
}
route.push('790 '+y)
for(let i=6;i>=0;i--){
  out.push(`<g class="snake"><animateTransform attributeName="transform" type="translate" values="${route.join(';')}" dur="18s" begin="${-4+i*0.115}s" repeatCount="indefinite"/>
<rect x="-6" y="-6" width="13" height="13" rx="4" fill="${i?'#e9913c':'#ffcd6e'}" opacity="${1-i*.095}"/>
${i?'':'<path stroke="#302c1d" stroke-width="3" d="M3 -4v3M3 1v3"/>'}</g>`)
}
writeFileSync('assets/calendar.svg',out.join('\n')+'\n</svg>\n')
