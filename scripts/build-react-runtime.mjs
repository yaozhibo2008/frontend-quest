import * as esbuild from 'esbuild'

// 预先打包 React，预览 iframe 里直接用全局变量，不走外网 CDN
await esbuild.build({
  entryPoints: ['src/preview/react-runtime.js'],
  bundle: true,
  format: 'iife',
  outfile: 'public/preview-react.js',
  minify: true,
  define: {
    'process.env.NODE_ENV': '"production"',
  },
})
