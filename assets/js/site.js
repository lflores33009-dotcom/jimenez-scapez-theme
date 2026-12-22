/* Jimenez Scapez: header state, hero entrance, scroll reveals, call bar, form help, lead events. No dependencies. */
( function () {
	var doc = document.documentElement;
	doc.classList.add( 'js-ready' );
	var motion = doc.classList.contains( 'js-motion' );
	var finePointer = window.matchMedia( '(hover: hover) and (pointer: fine)' ).matches;

	/* ---------- Header: firms up once the page scrolls ---------- */
	var ticking = false;
	var onScroll = function () {
		if ( ticking ) { return; }
		ticking = true;
		requestAnimationFrame( function () {
			document.body.classList.toggle( 'is-scrolled', window.scrollY > 24 );
			ticking = false;
		} );
	};
	window.addEventListener( 'scroll', onScroll, { passive: true } );
	onScroll();

	/* ---------- Current page in the menu ---------- */
	var here = location.pathname.replace( /\/+$/, '/' );
	document.querySelectorAll( '.js-nav a.wp-block-navigation-item__content' ).forEach( function ( a ) {
		var path = new URL( a.href, location.href ).pathname;
		if ( path !== '/' && a.hash === '' && here.indexOf( path ) === 0 ) {
			a.setAttribute( 'aria-current', 'page' );
		}
	} );

	/* ---------- The phone bar's estimate button jumps to this page's form when there is one ---------- */
	var estimate = document.getElementById( 'estimate' );
	if ( estimate ) {
		document.querySelectorAll( '.js-callbar__quote, .js-header-quote a, .js-nav-cta a' ).forEach( function ( a ) { a.setAttribute( 'href', '#estimate' ); } );
	}

	/* ---------- Phone bar steps aside for the footer, the form, the page's own estimate buttons, and while typing ---------- */
	var callbar = document.querySelector( '.js-callbar' );
	if ( callbar && 'IntersectionObserver' in window ) {
		var showing = [];
		var watch = function ( el, margin ) {
			if ( ! el ) { return; }
			new IntersectionObserver( function ( entries ) {
				var on = entries[ entries.length - 1 ].isIntersecting;
				showing = showing.filter( function ( x ) { return x !== el; } );
				if ( on ) { showing.push( el ); }
				callbar.classList.toggle( 'is-hidden', showing.length > 0 );
			}, { rootMargin: margin } ).observe( el );
		};
		watch( document.querySelector( '.js-footer' ), '0px 0px -40% 0px' );
		watch( document.querySelector( '.js-form' ), '-80px 0px -20% 0px' );
		document.querySelectorAll( '.js-main .wp-block-buttons a[href*="#estimate"]' ).forEach( function ( a ) { watch( a, '-70px 0px -20px 0px' ); } );
	}
	if ( callbar ) {
		document.addEventListener( 'focusin', function ( e ) { if ( e.target.matches( 'input, select, textarea' ) ) { callbar.classList.add( 'is-typing' ); callbar.style.display = 'none'; } } );
		document.addEventListener( 'focusout', function () { callbar.classList.remove( 'is-typing' ); callbar.style.display = ''; } );
	}

	/* ---------- Hero entrance: the headline rises line by line, then the rest ---------- */
	var splitWords = function ( el ) {
		var walk = function ( node ) {
			Array.prototype.slice.call( node.childNodes ).forEach( function ( child ) {
				if ( child.nodeType === 3 ) {
					var parts = child.textContent.split( /(\s+)/ );
					var frag = document.createDocumentFragment();
					parts.forEach( function ( part ) {
						if ( ! part ) { return; }
						if ( /^\s+$/.test( part ) ) { frag.appendChild( document.createTextNode( part ) ); return; }
						var mask = document.createElement( 'span' );
						mask.className = 'js-line';
						var inner = document.createElement( 'span' );
						inner.textContent = part;
						mask.appendChild( inner );
						frag.appendChild( mask );
					} );
					node.replaceChild( frag, child );
				} else if ( child.nodeType === 1 && child.tagName !== 'BR' ) {
					walk( child );
				}
			} );
		};
		walk( el );
		var top = null;
		var line = -1;
		el.querySelectorAll( '.js-line' ).forEach( function ( mask ) {
			var t = mask.offsetTop;
			if ( top === null || Math.abs( t - top ) > 4 ) { line++; top = t; }
			mask.firstChild.style.setProperty( '--d', Math.min( line, 4 ) * 80 + 'ms' );
		} );
		return line + 1;
	};

	var hero = document.querySelector( '.js-main .js-hero, .js-main .js-project-hero, .js-main .js-page-head' );
	if ( hero && motion ) {
		var h1 = hero.querySelector( 'h1' );
		var lines = h1 ? splitWords( h1 ) : 0;
		var start = 260 + Math.min( lines, 4 ) * 80;
		var after = hero.querySelectorAll( '.js-crumbs, h1 ~ *:not(.wp-block-columns), .js-enter > *:not(h1), .wp-block-cover__inner-container > *:not(h1)' );
		var n = 0;
		after.forEach( function ( el ) {
			if ( el.closest( '.js-hero-form' ) || el.hasAttribute( 'data-enter-after' ) ) { return; }
			el.setAttribute( 'data-enter-after', '' );
			el.style.setProperty( '--d', ( el.matches( '.js-crumbs' ) || el.querySelector( '.js-crumbs' ) ? 0 : start + n++ * 60 ) + 'ms' );
		} );
		var panel = hero.querySelector( '.js-hero-form' );
		if ( panel ) { panel.setAttribute( 'data-enter-panel', '' ); }
		requestAnimationFrame( function () {
			requestAnimationFrame( function () {
				hero.classList.add( 'is-entered' );
				if ( panel ) { panel.classList.add( 'is-entered' ); }
			} );
		} );
	}

	/* ---------- Scroll reveals: headings rise, photographs open, the process line draws ---------- */
	if ( motion ) {
		var targets = [];
		document.querySelectorAll( '.js-main .js-section:not(.js-hero) > h2, .js-main .jsp-row-title' ).forEach( function ( el ) {
			el.setAttribute( 'data-reveal', '' );
			targets.push( el );
		} );
		document.querySelectorAll( '[data-reveal-img]' ).forEach( function ( el ) {
			if ( ! el.closest( '.js-hero' ) ) { targets.push( el ); }
		} );
		document.querySelectorAll( '.js-steps' ).forEach( function ( list ) {
			Array.prototype.forEach.call( list.children, function ( li, i ) { li.style.setProperty( '--i', i ); } );
			targets.push( list );
		} );
		var io = new IntersectionObserver( function ( entries ) {
			entries.forEach( function ( entry ) {
				if ( entry.isIntersecting ) {
					entry.target.classList.add( 'is-in' );
					io.unobserve( entry.target );
				}
			} );
		}, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 } );
		targets.forEach( function ( el ) { io.observe( el ); } );
		window.addEventListener( 'beforeprint', function () { targets.forEach( function ( el ) { el.classList.add( 'is-in' ); } ); } );
	} else {
		doc.classList.remove( 'js-motion' );
	}

	/* ---------- A soft brass light follows the pointer along service rows ---------- */
	if ( finePointer ) {
		document.addEventListener( 'pointermove', function ( e ) {
			var card = e.target.closest && e.target.closest( 'a.js-card' );
			if ( ! card ) { return; }
			var r = card.getBoundingClientRect();
			card.style.setProperty( '--mx', ( e.clientX - r.left ) + 'px' );
			card.style.setProperty( '--my', ( e.clientY - r.top ) + 'px' );
		}, { passive: true } );
	}

	/* ---------- Estimate form: errors under each field, one submit at a time ---------- */
	var MAX_PHOTOS = 3;
	var MAX_BYTES = 8 * 1024 * 1024;
	var messages = {
		name: 'Please enter your name.',
		phone: 'Please enter a phone number with area code, so Vicente can call you back.',
		service: 'Please choose the service you need.',
		town: 'Please enter the town where the work is.',
		email: 'That email address doesn\'t look right. Check it, or leave it empty.',
		photos: 'Photos must be JPG, PNG or WebP, 8 MB or smaller each, 3 at most.'
	};
	var setError = function ( field, text ) {
		var wrap = field.closest( '.js-field' );
		if ( ! wrap ) { return; }
		var id = field.id + '-error';
		var note = document.getElementById( id );
		if ( text ) {
			if ( ! note ) {
				note = document.createElement( 'p' );
				note.className = 'js-field-error';
				note.id = id;
				wrap.appendChild( note );
			}
			note.textContent = text;
			field.setAttribute( 'aria-invalid', 'true' );
			field.setAttribute( 'aria-describedby', id );
		} else {
			if ( note ) { note.remove(); }
			field.removeAttribute( 'aria-invalid' );
			field.removeAttribute( 'aria-describedby' );
		}
	};
	var check = function ( field ) {
		var name = field.name.replace( '[]', '' );
		var value = ( field.value || '' ).trim();
		if ( name === 'phone' ) { return value.replace( /\D/g, '' ).length >= 10 ? '' : messages.phone; }
		if ( name === 'email' ) { return ! value || /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test( value ) ? '' : messages.email; }
		if ( name === 'photos' ) {
			var files = Array.prototype.slice.call( field.files || [] );
			if ( files.length > MAX_PHOTOS ) { return messages.photos; }
			for ( var i = 0; i < files.length; i++ ) {
				if ( files[ i ].size > MAX_BYTES || ! /^image\/(jpeg|png|webp)$/.test( files[ i ].type ) ) { return messages.photos; }
			}
			return '';
		}
		if ( field.required && ! value ) { return messages[ name ] || 'Please fill this in.'; }
		return '';
	};

	document.querySelectorAll( '.js-form' ).forEach( function ( form ) {
		form.noValidate = true;
		var fields = form.querySelectorAll( 'input[name]:not([type=hidden]):not([name=website]), select[name], textarea[name]' );

		/* Errors the server sent back get their words under the field too. */
		fields.forEach( function ( field ) {
			if ( field.getAttribute( 'aria-invalid' ) === 'true' ) { setError( field, check( field ) || messages[ field.name.replace( '[]', '' ) ] || '' ); }
			field.addEventListener( 'blur', function () { if ( field.getAttribute( 'aria-invalid' ) === 'true' ) { setError( field, check( field ) ); } } );
			field.addEventListener( 'change', function () { if ( field.getAttribute( 'aria-invalid' ) === 'true' || field.type === 'file' ) { setError( field, check( field ) ); } } );
		} );

		form.addEventListener( 'submit', function ( e ) {
			var first = null;
			fields.forEach( function ( field ) {
				var problem = check( field );
				setError( field, problem );
				if ( problem && ! first ) { first = field; }
			} );
			if ( first ) {
				e.preventDefault();
				var more = first.closest( 'details' );
				if ( more ) { more.open = true; }
				first.focus();
				return;
			}
			var button = form.querySelector( 'button[type=submit]' );
			if ( form.getAttribute( 'data-sending' ) ) { e.preventDefault(); return; }
			form.setAttribute( 'data-sending', '1' );
			if ( button ) {
				button.setAttribute( 'aria-busy', 'true' );
				button.textContent = 'Sending your request…';
			}
		} );
	} );
	/* Back-forward cache: a restored page gets its button back. */
	window.addEventListener( 'pageshow', function ( e ) {
		if ( ! e.persisted ) { return; }
		document.querySelectorAll( '.js-form[data-sending]' ).forEach( function ( form ) {
			form.removeAttribute( 'data-sending' );
			var button = form.querySelector( 'button[type=submit]' );
			if ( button ) { button.removeAttribute( 'aria-busy' ); button.textContent = 'Get my free estimate'; }
		} );
	} );

	/* ---------- Lead events for GA4 or Tag Manager ----------
	   Site Kit loads plain gtag.js, which ignores {event: ...} objects in dataLayer, so send through gtag() when it exists.
	   Without gtag (a Tag Manager container instead), push the object for a GTM trigger. */
	window.dataLayer = window.dataLayer || [];
	var push = function ( event, data ) {
		var payload = { page_path: location.pathname };
		for ( var k in data ) { payload[ k ] = data[ k ]; }
		if ( typeof window.gtag === 'function' ) {
			window.gtag( 'event', event, payload );
		} else {
			payload.event = event;
			window.dataLayer.push( payload );
		}
	};

	/* ---------- First visit source, sent with the estimate form so each lead says where it came from ---------- */
	var source = '';
	try {
		source = localStorage.getItem( 'js_first_source' ) || '';
		if ( ! source ) {
			var q = new URLSearchParams( location.search );
			var ref = document.referrer ? new URL( document.referrer ).hostname : '';
			if ( q.get( 'utm_source' ) ) {
				source = q.get( 'utm_source' ) + ( q.get( 'utm_medium' ) ? ' / ' + q.get( 'utm_medium' ) : '' ) + ( q.get( 'utm_campaign' ) ? ' / ' + q.get( 'utm_campaign' ) : '' );
			} else if ( q.get( 'gclid' ) ) {
				source = 'google / cpc';
			} else if ( ref && ref !== location.hostname ) {
				source = ref;
			} else {
				source = 'direct';
			}
			source = source.slice( 0, 100 ) + ' (landed on ' + location.pathname + ')';
			localStorage.setItem( 'js_first_source', source );
		}
	} catch ( err ) { /* storage blocked: the lead still goes through without a source */ }
	document.querySelectorAll( '.js-form input[name="source"]' ).forEach( function ( input ) { input.value = source; } );
	document.addEventListener( 'click', function ( e ) {
		var link = e.target.closest( 'a[href^="tel:"]' );
		if ( link ) { push( 'phone_click', { link_location: link.closest( 'header, footer, .js-callbar' ) ? 'chrome' : 'content' } ); }
		if ( e.target.closest( 'a[href^="mailto:"]' ) ) { push( 'email_click', {} ); }
		var quote = e.target.closest( 'a[href*="#estimate"]' );
		if ( quote ) { push( 'estimate_click', { link_text: quote.textContent.trim(), link_location: quote.closest( '.js-callbar' ) ? 'phone bar' : quote.closest( 'header' ) ? 'header' : quote.closest( '.js-hero' ) ? 'top of page' : 'page' } ); }
	} );
	var leadForm = document.querySelector( '.js-form' );
	if ( leadForm ) {
		var started = false;
		leadForm.addEventListener( 'input', function () { if ( ! started ) { started = true; push( 'form_start', { form_id: 'estimate' } ); } } );
		leadForm.addEventListener( 'submit', function ( e ) {
			if ( e.defaultPrevented ) { return; }
			var service = leadForm.querySelector( '[name="service"]' );
			push( 'form_submit', { form_id: 'estimate', service: service ? service.value : '' } );
		} );
	}
	if ( /[?&]estimate=sent/.test( location.search ) ) { push( 'generate_lead', { form_id: 'estimate', language: doc.lang && doc.lang.indexOf( 'es' ) === 0 ? 'es' : 'en' } ); }
} )();
