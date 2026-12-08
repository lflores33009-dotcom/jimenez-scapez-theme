<?php
/**
 * One-click updates from GitHub. WordPress shows "Update now" under Appearance > Themes
 * (and Dashboard > Updates) whenever a newer version is tagged in the GitHub repository.
 *
 * @package jimenez-scapez
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

require_once get_template_directory() . '/lib/plugin-update-checker/plugin-update-checker.php';

use YahnisElsts\PluginUpdateChecker\v6\PucFactory;

$jimenez_theme_checker = PucFactory::buildUpdateChecker(
	'https://github.com/lflores33009-dotcom/jimenez-scapez-theme/',
	get_template_directory() . '/functions.php',
	'jimenez-scapez'
);
$jimenez_theme_checker->setBranch( 'main' );
