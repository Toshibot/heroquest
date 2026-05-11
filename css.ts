await Bun.build({
  entrypoints: ['./src/css/custom-universal-css/css-custom.css'],
  outdir: './dist'
})