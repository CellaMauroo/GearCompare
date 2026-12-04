import { createServer } from 'node:http'
import { readFile, stat } from 'node:fs/promises'
import { extname, resolve, sep } from 'node:path'

const root = resolve('dist')
const mime = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.svg': 'image/svg+xml', '.png': 'image/png', '.ico': 'image/x-icon', '.json': 'application/json; charset=utf-8' }
const port = Number(process.env.PORT || 3000)

createServer(async (request, response) => {
  const pathname = new URL(request.url ?? '/', 'http://localhost').pathname
  const requested = resolve(root, '.' + decodeURIComponent(pathname))
  if (requested !== root && !requested.startsWith(root + sep)) { response.writeHead(403).end(); return }
  let target = requested
  try {
    if (!(await stat(target)).isFile()) target = resolve(root, 'index.html')
  } catch { target = extname(target) ? requested : resolve(root, 'index.html') }
  try {
    const contents = await readFile(target)
    response.writeHead(200, { 'content-type': mime[extname(target)] ?? 'application/octet-stream', 'x-content-type-options': 'nosniff' })
    response.end(contents)
  } catch { response.writeHead(404).end('Not found') }
}).listen(port, '0.0.0.0', () => console.log(`GearCompare listening on ${port}`))
