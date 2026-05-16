const fs = require('fs')
const path = require('path')

const srcFile = path.join(__dirname, 'src/index.js')
const distESMFile = path.join(__dirname, 'dist/index.esm.js')
const distJSFile = path.join(__dirname, 'dist/index.js')
const distTypeFile = path.join(__dirname, 'dist/index.d.ts')

let code = fs.readFileSync(srcFile, 'utf8')

// UMD format for script tag usage
const umdCode = `(function(global) {
  ${code.replace(/export\s+function\s+init/, 'function init')}
  global.init = init
})(typeof window !== 'undefined' ? window : this);`

fs.writeFileSync(distJSFile, umdCode)

// ES Module format
const esmCode = code.replace(/export\s+function\s+init/, 'export function init')
fs.writeFileSync(distESMFile, esmCode)

fs.writeFileSync(distTypeFile, `export interface TimelineItem {
  title?: string
  date?: string
  description?: string
  color?: string
}

export interface InitOptions {
  container?: HTMLElement
  data?: TimelineItem[]
  width?: number
  backgroundColor?: string
  interval?: number
  autoScroll?: boolean
}

export default function init(options?: InitOptions): {
  container: HTMLElement
  play: () => void
  pause: () => void
  togglePlay: () => void
  goTo: (index: number) => void
  destroy: () => void
}
`)