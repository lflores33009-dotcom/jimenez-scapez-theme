<?php
/**
 * Estimate buttons: where they go, what they say, and the gold button in the hero on phones.
 * Works on the finished page, so the stored text is never changed.
 *
 * @package jimenez-scapez
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/**
 * What each service page's estimate buttons name. Service page slug => a short word (10 letters at most, so the
 * button stays on one line on a small phone). A page not listed keeps "Get my free estimate".
 */
function jimenez_theme_cta_nouns() {
	return array(
		'hardscaping'              => 'patio',
		'retaining-walls'          => 'wall',
		'paver-driveways'          => 'driveway',
		'pool-decking'             => 'pool deck',
		'decks'                    => 'deck',
		'landscape-design'         => 'design',
		'landscaping'              => 'yard',
		'landscape-lighting'       => 'lighting',
		'water-and-fire-features'  => 'fire pit',
		'sod-aeration-overseeding' => 'lawn',
		'sprinkler-installation'   => 'sprinkler',
		'snow-removal'             => 'snow',
	);
}

/* After shortcodes (11), so the form is already on the page. */
add_filter( 'the_content', function ( $content ) {
	if ( is_admin() || ! is_page() || ! in_the_loop() || false === strpos( $content, 'id="estimate"' ) ) {
		return $content;
	}

	// This page has its own form: its buttons go there, not to the home or contact page.
	$home    = preg_quote( untrailingslashit( home_url() ), '#' );
	$content = preg_replace( '#href="(?:' . $home . ')?/(?:contact/)?\#estimate"#', 'href="#estimate"', $content );

	// Phones: the form sits below the hero text there, so the hero gets a gold button above "Call".
	$call = '<div class="wp-block-button is-style-outline js-call';
	$at   = strpos( $content, $call );
	$form = strpos( $content, 'js-hero-form' );
	if ( false !== $at && false !== $form && $at < $form ) {
		$label   = is_page( 'es' ) ? 'Pedir mi presupuesto gratis' : 'Get my free estimate';
		$content = substr_replace( $content, '<div class="wp-block-button js-hero-quote"><a class="wp-block-button__link wp-element-button" href="#estimate">' . $label . '</a></div>' . "\n", $at, 0 );
	}

	// Service pages name the job on the page's buttons. The form's title already names it.
	$page  = get_post();
	$nouns = jimenez_theme_cta_nouns();
	if ( $page && $page->post_parent && 'services' === get_post_field( 'post_name', $page->post_parent ) && isset( $nouns[ $page->post_name ] ) ) {
		$content = preg_replace( '#>\s*Get my free estimate\s*</a>#', '>Get my free ' . esc_html( $nouns[ $page->post_name ] ) . ' estimate</a>', $content );
	}
	return $content;
}, 30 );
