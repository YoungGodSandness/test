import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import obfuscatorPlugin from 'vite-plugin-javascript-obfuscator'

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')

  return {
    base: env.VITE_BASE_PATH || '/',
    plugins: [
      react(),
      obfuscatorPlugin({
        apply: 'build',
        debugger: false,
        include: [/src\/.*\.(?:[cm]?[jt]sx?)(?:\?.*)?$/],
        exclude: [/node_modules/, /\.css$/, /\.json$/],
        options: {
          compact: true,
          controlFlowFlattening: true,
          controlFlowFlatteningThreshold: 0.75,
          deadCodeInjection: false,
          debugProtection: false,
          disableConsoleOutput: false,
          identifierNamesGenerator: 'hexadecimal',
          renameGlobals: false,
          rotateStringArray: true,
          selfDefending: true,
          stringArray: true,
          stringArrayThreshold: 0.75,
          unicodeEscapeSequence: false,
        },
      }),
    ],
  }
})
