<!doctype html>
<html <?php language_attributes(); ?>>
<head>
    <?php wp_head(); ?>
</head>

<body <?php body_class(); ?>>
<?php wp_body_open(); ?>

<div id="siteWrapper">
    <header class="site-header">
        <?php block_template_part( 'header' ); ?>
    </header>

    <div class="siteInnerWrapper">
        <main>
