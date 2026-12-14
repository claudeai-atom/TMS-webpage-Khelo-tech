import { copyFile, rm } from 'node:fs/promises'

// Keep Vite's source template separate from the static GitHub Pages entrypoint.
await copyFile('dist/index.source.html', 'dist/index.html')
await rm('dist/index.source.html')
