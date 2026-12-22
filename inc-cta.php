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

/* After shortcodes (11), so the form is already on the page. */
add_filter( 'the_content', function ( $content ) {
	if ( is_admin() || ! is_page() || ! in_the_loop() || false === strpos( $content, 'id="estimate"' ) ) {
		return $content;
	}

	// This page has its own form: its buttons go there, not to the home or contact page.
	$home    = preg_quote( untrailingslashit( home_url() ), '#' );
	$content = preg_replace( '#href="(?:' . $home . ')?/(?:contact/)?\#estimate"#', 'href="#estimate"', $content );

	// Phones: the form sits below the hero text there, so the hero gets a gold button above "Call".
	// It says the same thing as the button in the page's closing section, so there is one place to edit the words.
	$call = '<div class="wp-block-button is-style-outline js-call';
	$at   = strpos( $content, $call );
	$form = strpos( $content, 'js-hero-form' );
	if ( false !== $at && false !== $form && $at < $form ) {
		$es    = is_page( 'es' );
		$label = $es ? 'Pedir mi presupuesto gratis' : 'Get my free estimate';
		if ( preg_match_all( '#href="\#estimate">([^<]+)</a>#', $content, $found ) ) {
			$label = trim( end( $found[1] ) );
		}
		$note    = $es ? 'Visita y presupuesto por escrito gratis, sin compromiso.' : ( is_page( 'snow-removal' ) ? 'Free written quote. No obligation.' : 'Free site visit and written quote. No obligation.' );
		$gold    = '<div class="wp-block-button js-hero-quote"><a class="wp-block-button__link wp-element-button" href="#estimate">' . $label . '</a></div>' . "\n";
		$end     = strpos( $content, '</div>', $at ) + 6;
		$content = substr( $content, 0, $at ) . $gold . substr( $content, $at, $end - $at ) . '<p class="js-hero-note">' . $note . '</p>' . substr( $content, $end );
	}
	return $content;
}, 30 );
