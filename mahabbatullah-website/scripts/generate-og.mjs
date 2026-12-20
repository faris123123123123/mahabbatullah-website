import sharp from 'sharp'
const C=315,R=190,h=R/Math.SQRT2
const svg=`<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
<rect width="1200" height="630" fill="#1E4035"/>
<g transform="translate(870 315)" fill="none" stroke="#C3A574" stroke-width="2.5" stroke-linejoin="round">
<circle r="230" stroke-opacity=".25" stroke-width="1.5"/>
<rect x="${-h}" y="${-h}" width="${2*h}" height="${2*h}"/>
<rect x="${-h}" y="${-h}" width="${2*h}" height="${2*h}" transform="rotate(45)"/>
</g>
<text x="80" y="285" font-family="Georgia, serif" font-size="76" fill="#F7F5EF">Mahabbatullah</text>
<text x="80" y="370" font-family="Georgia, serif" font-size="76" fill="#F7F5EF">Wamardhotillah</text>
<text x="82" y="440" font-family="Arial, sans-serif" font-size="30" fill="#C3A574">Holistic Human Development</text>
</svg>`
await sharp(Buffer.from(svg)).png().toFile('public/og-image.png')
