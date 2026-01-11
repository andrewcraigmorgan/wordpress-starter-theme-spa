<?php
get_template_part('includes/plugins');
get_template_part('includes/logo');
get_template_part('includes/header_menu');

// Localise Starter Theme SPA
require_once get_stylesheet_directory() . '/Classes/Localise.php';
(new Localise)->actionsAndFilters();
