import { readFileSync, writeFileSync } from 'node:fs'
const picture = readFileSync('assets/dusk.png').toString('base64')
const dust = Array.from({length:18},(_,i)=>{
  const x=210+i*39,y=90+(i*137)%360
  return `<circle cx="${x}" cy="${y}" r="${2+i%3}" fill="#ffedb5" opacity="0"><animate attributeName="opacity" values="0;.85;0" dur="6s" begin="-${i*.73}s" repeatCount="indefinite"/><animateTransform attributeName="transform" type="translate" from="0 0" to="68 -100" dur="6s" begin="-${i*.73}s" repeatCount="indefinite"/></circle>`
}).join('\n')
writeFileSync('assets/dusk.svg',`<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 2172 724" width="2172" height="724">
<defs>
<pattern id="lines" width="4" height="5" patternUnits="userSpaceOnUse"><path stroke="#171b14" stroke-opacity=".21" stroke-width="2" d="M0 1H4"/></pattern>
<clipPath id="screen"><path d="M1218 213L1360 240L1378 426L1240 438Z"/></clipPath>
</defs>
<image width="2172" height="724" xlink:href="data:image/png;base64,${picture}"/>
<g clip-path="url(#screen)">
<rect width="100%" height="100%" fill="url(#lines)"/>
<rect x="1215" width="170" height="23" fill="#ffeea3" opacity=".07"><animate attributeName="y" values="180;450;450" dur="5s" repeatCount="indefinite"/></rect>
<rect x="1255" y="419" width="8" height="10" fill="#ffdc74"><animate attributeName="fill" values="#ffdc74;#352f25" calcMode="discrete" dur="1.2s" repeatCount="indefinite"/></rect>
</g>
${dust}
<g fill="none" stroke="#ffebca" stroke-width="9" stroke-linecap="round" opacity=".23">
<path d="M1147 546 Q1190 512 1147 480 T1147 410 T1147 350" stroke-dasharray="36 84"><animate attributeName="stroke-dashoffset" from="0" to="-240" dur="4s" repeatCount="indefinite"/></path>
</g></svg>`)
