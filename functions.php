<?php
/**
 * Jimenez Scapez theme setup.
 *
 * @package jimenez-scapez
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

define( 'JIMENEZ_THEME_VERSION', '1.1.4' );

require_once get_template_directory() . '/inc-updates.php';
require_once get_template_directory() . '/inc-scenes.php';
require_once get_template_directory() . '/inc-cta.php';

add_action( 'after_setup_theme', function () {
	add_theme_support( 'wp-block-styles' );
	add_theme_support( 'editor-styles' );
	add_theme_support( 'responsive-embeds' );
	add_editor_style( array( 'assets/css/site.css', 'assets/css/stone.css' ) );
	add_post_type_support( 'page', 'excerpt' );
} );

add_action( 'wp_enqueue_scripts', function () {
	$dir = get_template_directory_uri();
	wp_enqueue_style( 'jimenez-site', $dir . '/assets/css/site.css', array(), JIMENEZ_THEME_VERSION );
	wp_enqueue_style( 'jimenez-stone', $dir . '/assets/css/stone.css', array( 'jimenez-site' ), JIMENEZ_THEME_VERSION );
	wp_enqueue_script( 'jimenez-site', $dir . '/assets/js/site.js', array(), JIMENEZ_THEME_VERSION, array( 'strategy' => 'defer', 'in_footer' => true ) );
} );

/**
 * Business facts from the core plugin, with the theme's own fallbacks.
 */
function jimenez_theme_business() {
	$b = function_exists( 'jimenez_business' ) ? jimenez_business() : array();
	return wp_parse_args( $b, array(
		'name'       => 'Jimenez Scapez',
		'phone'      => '856-575-8063',
		'phone_e164' => '+18565758063',
		'hic'        => '',
	) );
}

/**
 * Glass call and estimate bar on phones. Hides while the footer is on screen.
 */
add_action( 'wp_footer', function () {
	$b  = jimenez_theme_business();
	$es = is_page( 'es' );
	?>
	<nav class="js-callbar" aria-label="<?php echo $es ? 'Contacto rápido' : 'Quick contact'; ?>">
		<a class="js-callbar__call js-call" href="tel:<?php echo esc_attr( $b['phone_e164'] ); ?>"<?php if ( $es ) { echo ' aria-label="Llamar al ' . esc_attr( $b['phone'] ) . '"'; } ?>><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/></svg><?php echo $es ? '' : 'Call '; ?><?php echo esc_html( $b['phone'] ); ?></a>
		<a class="js-callbar__quote" href="<?php echo esc_url( $es ? get_permalink() . '#estimate' : home_url( '/contact/#estimate' ) ); ?>"><?php echo $es ? 'Presupuesto gratis' : 'Free estimate'; ?></a>
	</nav>
	<?php
} );

/**
 * Scroll reveals and the hero entrance switch on before first paint, only when motion is allowed.
 * If the script never runs, nothing is ever hidden.
 */
add_action( 'wp_head', function () {
	echo "<script>(function(d){if(!matchMedia('(prefers-reduced-motion: reduce)').matches&&'IntersectionObserver'in window){d.classList.add('js-motion');setTimeout(function(){if(!d.classList.contains('js-ready')){d.classList.remove('js-motion')}},2500)}})(document.documentElement)</script>\n";
}, 0 );

/**
 * Preload the two fonts used above the fold.
 */
add_action( 'wp_head', function () {
	$dir = get_template_directory_uri() . '/assets/fonts/';
	foreach ( array( 'manrope-latin-wght-normal.woff2', 'inter-latin-400-normal.woff2' ) as $font ) {
		printf( '<link rel="preload" href="%s" as="font" type="font/woff2" crossorigin>' . "\n", esc_url( $dir . $font ) );
	}
	echo '<meta name="theme-color" content="#0D0C0B">' . "\n";
}, 1 );

/**
 * [jimenez_copyright]: "© 2026 Jimenez Scapez. Insured." plus the NJ HIC number once it is set in the core plugin.
 */
add_shortcode( 'jimenez_copyright', function () {
	$b    = jimenez_theme_business();
	$text = sprintf( '© %1$s %2$s. Insured.', wp_date( 'Y' ), $b['name'] );
	if ( ! empty( $b['hic'] ) ) {
		$text .= ' NJ HIC #' . $b['hic'] . '.';
	}
	if ( ! empty( $b['njtc'] ) ) {
		$text .= ' NJTC #' . $b['njtc'] . '.';
	}
	return esc_html( $text );
} );

/**
 * Breadcrumbs fall back to nothing if the core plugin is off, instead of printing the shortcode.
 */
add_action( 'init', function () {
	if ( ! shortcode_exists( 'jimenez_breadcrumbs' ) ) {
		add_shortcode( 'jimenez_breadcrumbs', '__return_empty_string' );
	}
	foreach ( array( 'jimenez_project_meta', 'jimenez_project_gallery', 'jimenez_before_after', 'jimenez_featured_projects' ) as $tag ) {
		if ( ! shortcode_exists( $tag ) ) {
			add_shortcode( $tag, '__return_empty_string' );
		}
	}
}, 20 );

/**
 * One-time footer reset (1.1.1). A footer saved earlier in Appearance > Editor is stored in the database
 * and overrides this theme's parts/footer.html, so newer links (Gloucester County, Washington Township,
 * Retaining walls, Paver driveways) never showed. If the saved copy is missing those links, it goes to
 * the trash (Appearance > Editor > Patterns can bring it back) and the theme's footer, which lists every
 * page the old copy had and more, takes over. A footer saved after this update is left alone.
 *
 * @return string[] What changed.
 */
function jimenez_theme_reset_stale_footer() {
	if ( version_compare( (string) get_option( 'jimenez_theme_footer_level', '0' ), '1.1.1', '>=' ) ) {
		return array();
	}
	$changed = array();
	$parts   = get_posts( array(
		'post_type'      => 'wp_template_part',
		'post_status'    => 'publish',
		'name'           => 'footer',
		'posts_per_page' => 5,
		'no_found_rows'  => true,
		'tax_query'      => array( // phpcs:ignore WordPress.DB.SlowDBQuery
			array( 'taxonomy' => 'wp_theme', 'field' => 'name', 'terms' => get_stylesheet() ),
		),
	) );
	foreach ( $parts as $part ) {
		if ( false === strpos( $part->post_content, '/services/retaining-walls/' ) && false === strpos( $part->post_content, '/service-areas/washington-township/' ) ) {
			wp_trash_post( $part->ID );
			$changed[] = 'footer: old saved copy moved to trash (#' . $part->ID . ')';
		}
	}
	update_option( 'jimenez_theme_footer_level', '1.1.1', false );
	return $changed;
}
add_action( 'admin_init', 'jimenez_theme_reset_stale_footer' );
