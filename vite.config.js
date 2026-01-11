import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import path from 'path'
import fs from 'fs'
import { fileURLToPath } from 'url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))

// Plugin to create/remove hot file for PHP dev detection
function hotFilePlugin() {
    const hotFilePath = path.resolve(__dirname, '.vite-hot')

    return {
        name: 'hot-file',
        configureServer(server) {
            // Write hot file after server URLs are resolved
            const writeHotFile = () => {
                const port = server.config.server.port || 5173

                // Use VITE_DEV_HOST env var, or try to detect Docker gateway IP
                let host = process.env.VITE_DEV_HOST
                if (!host) {
                    const networks = server.resolvedUrls?.network || []
                    const dockerNetwork = networks.find(url => url.includes('172.'))
                    host = dockerNetwork ? new URL(dockerNetwork).hostname : 'localhost'
                }

                fs.writeFileSync(hotFilePath, `http://${host}:${port}`)
                console.log(`  ➜  Hot file: ${hotFilePath}`)
            }

            // Wait a tick for resolvedUrls to be populated
            server.httpServer?.once('listening', () => {
                setTimeout(writeHotFile, 100)
            })

            // Remove hot file when server closes
            server.httpServer?.on('close', () => {
                if (fs.existsSync(hotFilePath)) {
                    fs.unlinkSync(hotFilePath)
                }
            })
        },
        buildStart() {
            // Remove hot file at build start
            if (fs.existsSync(hotFilePath)) {
                fs.unlinkSync(hotFilePath)
            }
        },
    }
}

export default defineConfig(({ mode }) => {
    const isProduction = mode === 'production'

    return {
        plugins: [
            vue(),
            hotFilePlugin(),
        ],

        // Entry points
        build: {
            manifest: true,
            outDir: 'min',
            emptyOutDir: true,
            rollupOptions: {
                input: {
                    frontend: path.resolve(__dirname, 'src/front/front-index.js'),
                    admin: path.resolve(__dirname, 'src/admin/admin-index.js'),
                },
                output: {
                    entryFileNames: 'js/[name].js',
                    chunkFileNames: 'js/[name]-[hash].js',
                    assetFileNames: (assetInfo) => {
                        if (assetInfo.name?.endsWith('.css')) {
                            return '[name][extname]'
                        }
                        return 'assets/[name]-[hash][extname]'
                    },
                },
            },
            sourcemap: !isProduction,
        },

        // Dev server for HMR
        server: {
            host: '0.0.0.0',
            port: 5173,
            strictPort: true,
            cors: true,
            hmr: {
                host: 'localhost',
                port: 5173,
            },
        },

        // Resolve aliases and module resolution
        resolve: {
            alias: {
                '@': path.resolve(__dirname, 'src'),
                '@parent': path.resolve(__dirname, '../wordpress-starter-theme'),
                'vue': 'vue/dist/vue.esm-bundler.js',
                // Map packages so parent theme components can find them
                '@fortawesome/vue-fontawesome': path.resolve(__dirname, 'node_modules/@fortawesome/vue-fontawesome'),
                '@fortawesome/fontawesome-svg-core': path.resolve(__dirname, 'node_modules/@fortawesome/fontawesome-svg-core'),
            },
            // Dedupe to ensure single instances
            dedupe: ['vue', '@fortawesome/vue-fontawesome', '@fortawesome/fontawesome-svg-core'],
        },

        // CSS preprocessing
        css: {
            preprocessorOptions: {
                less: {
                    math: 'parens-division',
                    additionalData: `
                        @import "${path.resolve(__dirname, 'variables.less')}";
                        @import "${path.resolve(__dirname, 'mixins.less')}";
                        @import "${path.resolve(__dirname, 'reset.less')}";
                        @import "${path.resolve(__dirname, 'font.less')}";
                    `,
                },
            },
        },

        // Define globals
        define: {
            __VUE_PROD_HYDRATION_MISMATCH_DETAILS__: false,
            __VUE_OPTIONS_API__: true,
            __VUE_PROD_DEVTOOLS__: false,
        },

        // Optimize dependencies
        optimizeDeps: {
            include: ['vue', 'pinia'],
        },
    }
})
