<?php
/**
 * Stone look (1.1.0): which pages get the paver animations, and the markup they need.
 *
 * Paver pages (home, hardscaping, outdoor living, paver driveways, pool decking,
 * retaining walls, water and fire features, and the town pages for paver patios,
 * outdoor living and pool decks) get both animations: pavers being laid behind the
 * hero, and the sunset lighting section further down.
 * Landscape lighting gets the sunset section under a plain black hero.
 * Every other page gets a plain black hero.
 *
 * To move a page between groups, add or remove its slug below, or use the
 * `jimenez_theme_scene` filter.
 *
 * @package jimenez-scapez
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/**
 * Slugs of pages that are about pavers and hardscape.
 */
function jimenez_theme_paver_slugs() {
	return array( 'hardscaping', 'outdoor-living', 'paver-driveways', 'paver-patios', 'pool-decking', 'pool-decks', 'retaining-walls', 'water-and-fire-features' );
}

/**
 * The scene for the current page: 'pavers' (both animations), 'lit' (black hero and sunset) or 'black'.
 */
function jimenez_theme_scene() {
	static $scene = null;
	if ( null !== $scene ) {
		return $scene;
	}
	$scene = 'black';
	if ( is_front_page() ) {
		$scene = 'pavers';
	} elseif ( is_page() ) {
		$slug = get_post_field( 'post_name', get_queried_object_id() );
		if ( in_array( $slug, jimenez_theme_paver_slugs(), true ) ) {
			$scene = 'pavers';
		} elseif ( 'landscape-lighting' === $slug ) {
			$scene = 'lit';
		}
	}
	$scene = apply_filters( 'jimenez_theme_scene', $scene, get_queried_object_id() );
	return $scene;
}

add_filter( 'body_class', function ( $classes ) {
	$classes[] = 'js-look-stone';
	$classes[] = 'js-scene-' . sanitize_html_class( jimenez_theme_scene() );
	return $classes;
} );

add_action( 'wp_enqueue_scripts', function () {
	$scene = jimenez_theme_scene();
	if ( 'black' === $scene ) {
		return;
	}
	wp_enqueue_script( 'jimenez-pavers', get_template_directory_uri() . '/assets/js/pavers.js', array(), JIMENEZ_THEME_VERSION, array( 'strategy' => 'defer', 'in_footer' => true ) );
}, 20 );

/**
 * Heroes: drop the project photo the core plugin adds, then either lay the pavers behind the text or leave it black.
 * Runs after the plugin's own filter (priority 9).
 */
add_filter( 'render_block', function ( $html, $block ) {
	if ( 'core/group' !== $block['blockName'] || empty( $block['attrs']['className'] ) || ! preg_match( '/(^|\s)js-hero(\s|$)/', $block['attrs']['className'] ) ) {
		return $html;
	}
	$html = preg_replace( '#<figure class="js-hero-media"[^>]*>.*?</figure>#s', '', $html, 1 );
	$html = preg_replace( '/^(\s*<div\b[^>]*class="[^"]*?)\s?has-media([^"]*")/', '$1$2', $html, 1 );
	if ( 'pavers' !== jimenez_theme_scene() ) {
		return preg_replace( '/^(\s*<div\b[^>]*class="[^"]*)js-hero([^"]*")/', '$1js-hero is-black$2', $html, 1 );
	}
	$pv = '<div class="js-pv" aria-hidden="true"><div class="js-pv__plane"><canvas class="js-pv__canvas"></canvas></div><div class="js-pv__gleam"></div><div class="js-pv__haze"></div></div>';
	return preg_replace( '/^(\s*<div\b[^>]*class="[^"]*)js-hero([^"]*"[^>]*>)/', '$1js-hero has-pavers$2' . $pv, $html, 1 );
}, 20, 2 );

/**
 * Stone look: the dark bands in the middle of a page become light stone panels.
 * The hero stays dark.
 */
add_filter( 'render_block', function ( $html, $block ) {
	if ( 'core/group' !== $block['blockName'] || empty( $block['attrs']['className'] ) ) {
		return $html;
	}
	$cls = ' ' . $block['attrs']['className'] . ' ';
	if ( false === strpos( $cls, ' js-section ' ) || false === strpos( $cls, ' is-dark ' ) || false !== strpos( $cls, ' js-hero ' ) ) {
		return $html;
	}
	return preg_replace( '/^(\s*<div\b[^>]*class="[^"]*?)\bis-dark\b([^"]*")/', '$1is-stone is-panel$2', $html, 1 );
}, 20, 2 );

/**
 * The sunset lighting section: Blender frames scrubbed by scroll.
 */
function jimenez_theme_lit_section() {
	$dir  = get_template_directory_uri() . '/assets/lit/';
	$es   = is_page( 'es' );
	$h2   = $es ? 'Iluminado de noche' : 'Lit after dark';
	$p    = $es ? 'Cocinas exteriores, fogatas, muros para sentarse e iluminación de bajo voltaje, hechos para las noches afuera. Siga bajando para ver la puesta del sol.' : 'Outdoor kitchens, fire pits, seating walls and low-voltage lighting, built for nights outside. Keep scrolling to watch the sun go down.';
	$note = $es ? 'Imagen 3D hecha para mostrar la idea, no un trabajo terminado.' : 'A 3D render made to show the idea, not a finished job.';
	$turn = $es ? 'Gire el teléfono para verlo más grande' : 'Turn your phone sideways to see it bigger';
	// The home page names the towns people search from.
	$home = ! $es && is_front_page();
	if ( $home ) {
		$h2 = 'Outdoor kitchens, fire pits and pergolas, lit after dark';
	}
	$body = $home
		? 'We plan the patio, fire pit, pergola and lighting as one space. We take projects in <a href="/service-areas/swedesboro/">Woolwich and Swedesboro</a> and in <a href="/service-areas/mullica-hill/">Mullica Hill</a>. Keep scrolling to watch the sun go down.'
		: esc_html( $p );
	$alt  = $es ? 'Un patio moderno con fogata, muro para sentarse y un pabellón con cocina exterior, pasando de la tarde a la noche con las luces encendidas' : 'A modern patio with a fire pit inside an L-shaped seat wall and an outdoor kitchen pavilion, going from afternoon sun to night with the lights on';
	return '<section class="js-lit alignfull' . ( $home ? ' is-long' : '' ) . '" aria-labelledby="js-lit-title" data-frames="' . esc_url( $dir ) . '" style="--js-lit-poster:url(' . esc_url( $dir . 'f001.webp' ) . ')">'
		. '<div class="js-lit__stick">'
		. '<canvas class="js-lit__seq" role="img" aria-label="' . esc_attr( $alt ) . '"></canvas>'
		. '<div class="js-lit__scrim" aria-hidden="true"></div>'
		. '<p class="js-lit__turn"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><rect x="7" y="3" width="10" height="18" rx="2"/><path d="M3 14a9 9 0 0 0 6 6M21 10a9 9 0 0 0-6-6"/></svg>' . esc_html( $turn ) . '</p>'
		. '<div class="js-lit__copy"><div class="js-lit__wrap"><h2 id="js-lit-title">' . esc_html( $h2 ) . '</h2><p>' . $body . '</p><p class="js-lit__note">' . esc_html( $note ) . '</p></div></div>'
		. '</div></section>';
}

/**
 * Put the sunset section in the page: on the home page after the projects band,
 * on other pages just before the closing estimate band.
 */
add_filter( 'render_block', function ( $html, $block ) {
	static $done = false;
	if ( $done || 'core/post-content' !== $block['blockName'] || ! is_singular( 'page' ) || 'black' === jimenez_theme_scene() ) {
		return $html;
	}
	if ( ! preg_match_all( '/<div class="wp-block-group alignfull js-section\b/', $html, $m, PREG_OFFSET_CAPTURE ) ) {
		return $html;
	}
	$done   = true;
	$starts = wp_list_pluck( $m[0], 1 );
	$count  = count( $starts );
	$at     = $count - 1;
	$areas  = is_front_page() ? strpos( $html, 'class="js-areas"' ) : false;
	if ( false !== $areas ) {
		// Just before the service area band, however many sections come above it.
		$at = count( array_filter( $starts, function ( $start ) use ( $areas ) {
			return $start < $areas;
		} ) ) - 1;
	}
	if ( $at < 1 ) {
		return $html . jimenez_theme_lit_section();
	}
	$pos = $starts[ $at ];
	return substr( $html, 0, $pos ) . jimenez_theme_lit_section() . substr( $html, $pos );
}, 20, 2 );
