import fs from 'node:fs'
const read = (file) => fs.readFileSync(file, 'utf8')
const url = (n) => 'data:image/jpeg;base64,' + fs.readFileSync('assets/' + n + '.jpg').toString('base64')
let doc = read('src/frame.html')
let replacements = {
  style: read('src/ui.css').replaceAll('GLASS_IMAGE', url('glass')),
  icons: read('assets/icons.json'),
  images: JSON.stringify({ film: url('film'), vials: url('vials') }),
  code: read('src/app.js'),
}
for (const [k, v] of Object.entries(replacements)) doc = doc.replace('/*' + k + '*/', () => v)
doc = doc.replace(
  '</head>',
  () => '\n<!--' + read('assets/Lucide-LICENSE.txt').replaceAll('--', '··') + '-->\n</head>',
)
fs.writeFileSync('Astra.html', doc)
