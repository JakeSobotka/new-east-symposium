<?php
/**
 * New East Symposium child theme.
 * Keep the parent Pro theme installed; do not edit Pro's core files.
 */

if (!defined('ABSPATH')) {
    exit;
}

add_action('wp_enqueue_scripts', function () {
    $css_path = get_stylesheet_directory() . '/style.css';
    wp_enqueue_style(
        'new-east-child',
        get_stylesheet_uri(),
        array(),
        file_exists($css_path) ? (string) filemtime($css_path) : '0.1.0'
    );

    $js_path = get_stylesheet_directory() . '/assets/js/main.js';
    if (file_exists($js_path)) {
        wp_enqueue_script(
            'new-east-child',
            get_stylesheet_directory_uri() . '/assets/js/main.js',
            array(),
            (string) filemtime($js_path),
            true
        );
    }
});
