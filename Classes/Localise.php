<?php
class Localise
{
    /**
     * Register all actions and filters for front end form
     */
    public function actionsAndFilters()
    {
        // Add scripts and styles to front end
        add_action('wp_enqueue_scripts', [$this, 'localizeJavascript'], 999);
    }

    /**
     * Introduce Localized JavaScript variables
     */
    public function localizeJavascript()
    {
        if (!is_admin()) {
            $translation_strings = [
                'mobile_menu_trigger_text' => __('Menu', 'starter-theme-spa')
            ];

            wp_localize_script('minified-scripts',
                'starter_theme_spa_localise',
                $translation_strings
            );
        }
    }
}
