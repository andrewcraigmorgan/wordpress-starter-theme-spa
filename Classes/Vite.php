<?php
/**
 * Vite Asset Helper
 *
 * Handles loading Vite assets in development (with HMR) and production modes.
 *
 * @author mtc.
 */
class Vite
{
    private string $devServerUrl;
    private string $manifestPath;
    private string $hotFilePath;
    private ?array $manifest = null;
    private ?bool $isDev = null;

    public function __construct()
    {
        // Dev server URL - uses host.docker.internal for Docker compatibility
        $viteHost = getenv('VITE_HOST') ?: 'localhost';
        $vitePort = getenv('VITE_PORT') ?: '5173';
        $this->devServerUrl = "http://{$viteHost}:{$vitePort}";

        $this->manifestPath = get_stylesheet_directory() . '/min/.vite/manifest.json';
        $this->hotFilePath = get_stylesheet_directory() . '/.vite-hot';
    }

    /**
     * Check if Vite dev server is running
     */
    public function isDev(): bool
    {
        if ($this->isDev !== null) {
            return $this->isDev;
        }

        // In production environment, always use built assets
        if (defined('WP_ENVIRONMENT_TYPE') && WP_ENVIRONMENT_TYPE === 'production') {
            $this->isDev = false;
            return false;
        }

        // Check for explicit environment setting
        if (defined('VITE_DEV') && VITE_DEV) {
            $this->isDev = true;
            return true;
        }

        // Check for hot file (created by npm run dev)
        if (file_exists($this->hotFilePath)) {
            // Read dev server URL from hot file
            $hotUrl = trim(file_get_contents($this->hotFilePath));
            if ($hotUrl) {
                $this->devServerUrl = $hotUrl;
            }
            $this->isDev = true;
            return true;
        }

        $this->isDev = false;
        return false;
    }

    /**
     * Get the manifest contents
     */
    private function getManifest(): ?array
    {
        if ($this->manifest !== null) {
            return $this->manifest;
        }

        if (!file_exists($this->manifestPath)) {
            return null;
        }

        $this->manifest = json_decode(file_get_contents($this->manifestPath), true);
        return $this->manifest;
    }

    /**
     * Enqueue an entry point
     *
     * @param string $entry The entry name (e.g., 'frontend', 'admin')
     * @param array $deps WordPress script dependencies
     */
    public function enqueueScript(string $entry, array $deps = []): void
    {
        $entryPath = $this->getEntryPath($entry);

        if ($this->isDev()) {
            // Development: Load from Vite dev server
            $this->enqueueDevAssets($entry, $entryPath, $deps);
        } else {
            // Production: Load built assets
            $this->enqueueProdAssets($entry, $entryPath, $deps);
        }
    }

    /**
     * Get the entry file path based on entry name
     */
    private function getEntryPath(string $entry): string
    {
        $paths = [
            'frontend' => 'src/front/front-index.js',
            'admin' => 'src/admin/admin-index.js',
        ];

        return $paths[$entry] ?? $paths['frontend'];
    }

    /**
     * Enqueue development assets with HMR
     */
    private function enqueueDevAssets(string $entry, string $entryPath, array $deps): void
    {
        // Enqueue Vite client for HMR
        wp_enqueue_script(
            'vite-client',
            $this->devServerUrl . '/@vite/client',
            [],
            null
        );
        add_filter('script_loader_tag', [$this, 'addModuleAttribute'], 10, 2);

        // Enqueue the entry point
        wp_enqueue_script(
            "vite-{$entry}",
            $this->devServerUrl . '/' . $entryPath,
            array_merge(['vite-client'], $deps),
            null
        );
    }

    /**
     * Enqueue production assets from manifest
     */
    private function enqueueProdAssets(string $entry, string $entryPath, array $deps): void
    {
        $manifest = $this->getManifest();

        if (!$manifest || !isset($manifest[$entryPath])) {
            // Fallback to legacy paths if manifest not found
            $this->enqueueLegacyAssets($entry, $deps);
            return;
        }

        $entryData = $manifest[$entryPath];
        $baseUrl = get_stylesheet_directory_uri() . '/min/';
        $basePath = get_stylesheet_directory() . '/min/';

        // Enqueue CSS files
        if (!empty($entryData['css'])) {
            foreach ($entryData['css'] as $index => $cssFile) {
                $cssPath = $basePath . $cssFile;
                $version = file_exists($cssPath) ? filemtime($cssPath) : null;

                wp_enqueue_style(
                    "vite-{$entry}-css-{$index}",
                    $baseUrl . $cssFile,
                    [],
                    $version
                );
            }
        }

        // Enqueue JS
        $jsPath = $basePath . $entryData['file'];
        $version = file_exists($jsPath) ? filemtime($jsPath) : null;

        wp_enqueue_script(
            "vite-{$entry}",
            $baseUrl . $entryData['file'],
            $deps,
            $version
        );

        add_filter('script_loader_tag', [$this, 'addModuleAttribute'], 10, 2);
    }

    /**
     * Fallback to legacy webpack-style paths
     */
    private function enqueueLegacyAssets(string $entry, array $deps): void
    {
        $baseUrl = get_stylesheet_directory_uri() . '/min/';
        $basePath = get_stylesheet_directory() . '/min/';

        // JS
        $jsFile = "js/{$entry}.js";
        $jsPath = $basePath . $jsFile;
        if (file_exists($jsPath)) {
            wp_enqueue_script(
                "vite-{$entry}",
                $baseUrl . $jsFile,
                $deps,
                filemtime($jsPath)
            );
        }

        // CSS
        $cssFile = "{$entry}.css";
        $cssPath = $basePath . $cssFile;
        if (file_exists($cssPath)) {
            wp_enqueue_style(
                "vite-{$entry}-css",
                $baseUrl . $cssFile,
                [],
                filemtime($cssPath)
            );
        }
    }

    /**
     * Add type="module" to Vite script tags
     */
    public function addModuleAttribute(string $tag, string $handle): string
    {
        if (str_starts_with($handle, 'vite-')) {
            // Remove any existing type attribute and add type="module"
            $tag = preg_replace('/type=["\'][^"\']*["\']/', '', $tag);
            $tag = str_replace('<script ', '<script type="module" ', $tag);
            return $tag;
        }
        return $tag;
    }
}
