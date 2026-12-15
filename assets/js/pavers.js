/* Jimenez Scapez 1.1.0: the two paver scenes.
   1. Hero: 12 x 32 inch cream pavers with a charcoal border, laid row by row on a canvas seen in perspective.
   2. Lit after dark: 48 frames rendered in Blender, scrubbed by scroll from afternoon sun to night.
   Reduced motion: the patio is drawn finished and the lighting scene shows night. */
( function () {
	'use strict';
	var reduce = window.matchMedia( '(prefers-reduced-motion: reduce)' ).matches;
	var seed = 11;
	var rnd = function () { return ( seed = seed * 16807 % 2147483647 ) / 2147483647; };

	/* ---------------------------------------------------------------- 1. Pavers */
	var PAL = { sand: [ 34, 9, 43 ], stones: [ [ 42, 26, 86 ], [ 40, 22, 83 ], [ 44, 28, 88 ], [ 38, 20, 81 ], [ 43, 24, 85 ] ], border: [ [ 220, 5, 30 ], [ 215, 6, 34 ], [ 225, 4, 27 ], [ 218, 5, 32 ] ] };
	var tile = function ( size, fn ) {
		var c = document.createElement( 'canvas' ); c.width = c.height = size;
		var x = c.getContext( '2d' ), d = x.createImageData( size, size );
		for ( var i = 0; i < d.data.length; i += 4 ) { var v = fn(); d.data[ i ] = d.data[ i + 1 ] = d.data[ i + 2 ] = v; d.data[ i + 3 ] = 255; }
		x.putImageData( d, 0, 0 ); return c;
	};
	var noise, grain;
	var textures = function () {
		if ( noise ) { return; }
		noise = tile( 128, function () { return 110 + Math.random() * 145; } );
		grain = tile( 256, function () { return 128 + ( Math.random() + Math.random() - 1 ) * 90; } );
	};
	var grad = function ( x, x0, y0, x1, y1, a, b ) { var g = x.createLinearGradient( x0, y0, x1, y1 ); g.addColorStop( 0, a ); g.addColorStop( 1, b ); return g; };

	/* A concrete paver face: colour clouds, fine grit, aggregate specks, pits, crisp chamfer. */
	var paverImg = function ( w, h, hsl ) {
		var c = document.createElement( 'canvas' ); c.width = w; c.height = h;
		var x = c.getContext( '2d' ), hh = hsl[ 0 ], s = hsl[ 1 ], l = hsl[ 2 ], jl = l + ( rnd() - 0.5 ) * 9, jh = hh + ( rnd() - 0.5 ) * 5, i, n;
		var r = Math.max( 1.5, Math.min( w, h ) * 0.045 );
		x.beginPath(); x.roundRect( 0, 0, w, h, r ); x.fillStyle = 'hsl(' + jh + ' ' + s + '% ' + jl + '%)'; x.fill(); x.save(); x.clip();
		for ( i = 0; i < 7; i++ ) {
			var gx = rnd() * w, gy = rnd() * h, gr = ( 0.3 + rnd() * 0.7 ) * Math.max( w, h ) * 0.45, dk = rnd() < 0.5, g = x.createRadialGradient( gx, gy, 0, gx, gy, gr );
			g.addColorStop( 0, dk ? 'hsla(' + jh + ' ' + ( s + 4 ) + '% ' + ( jl - 9 ) + '% / .32)' : 'hsla(' + jh + ' ' + s + '% ' + ( jl + 7 ) + '% / .3)' );
			g.addColorStop( 1, 'hsla(' + jh + ' ' + s + '% ' + jl + '% / 0)' ); x.fillStyle = g; x.fillRect( 0, 0, w, h );
		}
		x.globalCompositeOperation = 'overlay'; x.globalAlpha = 0.32; x.fillStyle = x.createPattern( grain, 'repeat' ); x.translate( -rnd() * 256, -rnd() * 256 ); x.fillRect( 0, 0, w + 256, h + 256 ); x.setTransform( 1, 0, 0, 1, 0, 0 );
		x.globalCompositeOperation = 'source-over'; x.globalAlpha = 1;
		var spk = [ 'rgba(60,50,40,.2)', 'rgba(110,86,62,.2)', 'rgba(252,248,238,.38)', 'rgba(40,34,28,.24)', 'rgba(160,128,96,.22)', 'rgba(252,248,238,.3)' ];
		for ( i = 0, n = w * h / 55; i < n; i++ ) { x.fillStyle = spk[ ( rnd() * spk.length ) | 0 ]; var z = 0.5 + rnd() * rnd() * 1.7; x.beginPath(); x.ellipse( rnd() * w, rnd() * h, z, z * ( 0.6 + rnd() * 0.5 ), rnd() * 3, 0, 7 ); x.fill(); }
		for ( i = 0, n = w * h / 2400; i < n; i++ ) { var px = rnd() * w, py = rnd() * h, pz = 0.6 + rnd() * 1.1; x.fillStyle = 'rgba(0,0,0,.22)'; x.beginPath(); x.arc( px, py, pz, 0, 7 ); x.fill(); x.fillStyle = 'rgba(255,250,240,.35)'; x.beginPath(); x.arc( px + 0.5, py + 0.7, pz * 0.7, 0, 3.2 ); x.fill(); }
		var b = Math.max( 2, Math.min( w, h ) * 0.06 );
		x.fillStyle = grad( x, 0, 0, 0, b, 'rgba(255,250,236,.55)', 'rgba(255,250,236,0)' ); x.fillRect( 0, 0, w, b );
		x.fillStyle = grad( x, 0, 0, b, 0, 'rgba(255,250,236,.32)', 'rgba(255,250,236,0)' ); x.fillRect( 0, 0, b, h );
		x.fillStyle = grad( x, 0, h - b * 1.2, 0, h, 'rgba(0,0,0,0)', 'rgba(30,20,10,.5)' ); x.fillRect( 0, h - b * 1.2, w, b * 1.2 );
		x.fillStyle = grad( x, w - b, 0, w, 0, 'rgba(0,0,0,0)', 'rgba(30,20,10,.38)' ); x.fillRect( w - b, 0, b, h );
		x.restore(); return c;
	};
	/* Tight contact shadow that keeps each paver sitting down in its joint. */
	var aoImg = function ( w, h ) { var p = 8, c = document.createElement( 'canvas' ); c.width = w + p * 2; c.height = h + p * 2; var x = c.getContext( '2d' ); x.filter = 'blur(2.2px)'; x.fillStyle = 'rgba(20,14,8,.75)'; x.fillRect( p + 1, p + 1.6, w, h ); return c; };
	/* Soft drop shadow while a paver is still in the air. */
	var shadowImg = function ( w, h ) { var p = 16, c = document.createElement( 'canvas' ); c.width = w + p * 2; c.height = h + p * 2; var x = c.getContext( '2d' ); x.filter = 'blur(7px)'; x.fillStyle = 'rgba(0,0,0,.65)'; x.fillRect( p, p, w, h ); return c; };
	/* Lawn seen from above: thousands of short blades over a mottled base. */
	var lawn = function ( x, W, top, H ) {
		x.fillStyle = grad( x, 0, top, 0, H, 'hsl(92 30% 27%)', 'hsl(96 34% 21%)' ); x.fillRect( 0, top, W, H - top );
		for ( var i = 0; i < 40; i++ ) { var gx = rnd() * W, gy = top + rnd() * ( H - top ), gr = 40 + rnd() * 160, rg = x.createRadialGradient( gx, gy, 0, gx, gy, gr ); rg.addColorStop( 0, rnd() < 0.5 ? 'rgba(20,30,8,.28)' : 'rgba(140,160,60,.16)' ); rg.addColorStop( 1, 'rgba(0,0,0,0)' ); x.fillStyle = rg; x.fillRect( gx - gr, gy - gr, gr * 2, gr * 2 ); }
		x.lineCap = 'round';
		for ( var k = 0, n = W * ( H - top ) / 8; k < n; k++ ) {
			var bx = rnd() * W, by = top + rnd() * ( H - top ), a = -Math.PI / 2 + ( rnd() - 0.5 ) * 1.6, len = 3 + rnd() * 7, l = 16 + rnd() * 30, hu = 80 + rnd() * 30;
			x.strokeStyle = 'hsla(' + hu + ' ' + ( 32 + rnd() * 25 ) + '% ' + l + '% / ' + ( 0.5 + rnd() * 0.5 ) + ')'; x.lineWidth = 0.7 + rnd() * 0.9; x.beginPath(); x.moveTo( bx, by ); x.lineTo( bx + Math.cos( a ) * len, by + Math.sin( a ) * len ); x.stroke();
		}
	};
	/* Blades leaning over the border edge, drawn once the border is down. */
	var fringe = function ( x, W, edge, bh ) {
		x.lineCap = 'round';
		for ( var i = 0, n = W / 1.6; i < n; i++ ) {
			var bx = rnd() * W, by = edge + rnd() * bh * 0.25, a = -Math.PI / 2 + ( rnd() - 0.5 ) * 1.1, len = bh * ( 0.12 + rnd() * 0.42 ), l = 18 + rnd() * 28;
			x.strokeStyle = 'hsla(' + ( 82 + rnd() * 26 ) + ' ' + ( 36 + rnd() * 20 ) + '% ' + l + '% / ' + ( 0.6 + rnd() * 0.4 ) + ')'; x.lineWidth = 0.8 + rnd(); x.beginPath(); x.moveTo( bx, by );
			x.quadraticCurveTo( bx + Math.cos( a ) * len * 0.5, by + Math.sin( a ) * len * 0.6, bx + Math.cos( a ) * len, by + Math.sin( a ) * len ); x.stroke();
		}
	};

	/* Lay the patio. animate=false draws it finished. */
	var patio = function ( cv, animate ) {
		textures();
		var dpr = Math.min( window.devicePixelRatio || 1, 1.5 ), W = cv.width = Math.round( cv.clientWidth * dpr ), H = cv.height = Math.round( cv.clientHeight * dpr );
		var ctx = cv.getContext( '2d' ); seed = 11;
		if ( ! W || ! H ) { return Promise.resolve(); }
		var set = document.createElement( 'canvas' ); set.width = W; set.height = H; var sx = set.getContext( '2d' );
		sx.fillStyle = 'hsl(' + PAL.sand[ 0 ] + ' ' + PAL.sand[ 1 ] + '% ' + PAL.sand[ 2 ] + '%)'; sx.fillRect( 0, 0, W, H );
		sx.globalAlpha = 0.35; sx.globalCompositeOperation = 'multiply'; sx.fillStyle = sx.createPattern( noise, 'repeat' ); sx.fillRect( 0, 0, W, H ); sx.globalAlpha = 1; sx.globalCompositeOperation = 'source-over';
		/* 12 x 32 inch pavers; the border is a soldier course of darker stones. */
		var pu0 = Math.round( Math.max( 28, Math.min( W, H ) / 24, H / 36 ) ), pu = Math.round( pu0 * 12 / 9 ), pj = Math.max( 2, Math.round( pu * 0.04 ) ), pw = Math.round( pu * 32 / 12 );
		var edge = Math.round( H * 0.86 ), bw = Math.round( pu0 * 1.45 ), bh = Math.round( pu0 * 0.8 ), i, k, x, y;
		lawn( sx, W, edge, H );
		var VP = [], VB = [];
		for ( i = 0; i < 16; i++ ) { VP.push( paverImg( pw - pj, pu - pj, PAL.stones[ i % PAL.stones.length ] ) ); VB.push( paverImg( bw - pj, bh - pj, PAL.border[ i % PAL.border.length ] ) ); }
		var shP = shadowImg( pw - pj, pu - pj ), shB = shadowImg( bw - pj, bh - pj ), aoP = aoImg( pw - pj, pu - pj ), aoB = aoImg( bw - pj, bh - pj );
		var list = [];
		for ( x = bw / 2 - ( ( rnd() * bw ) | 0 ); x < W + bw; x += bw ) { list.push( { X: x, Y: edge - bh / 2, sh: shB, ao: aoB, bd: 1, img: VB[ ( rnd() * 16 ) | 0 ] } ); }
		for ( k = 0, y = edge - bh - pu / 2; y > -pu; k++, y -= pu ) { var off = ( ( k * 0.37 ) % 1 ) * pw; for ( x = -off + pw / 2; x < W + pw; x += pw ) { list.push( { X: x, Y: y, sh: shP, ao: aoP, img: VP[ ( rnd() * 16 ) | 0 ] } ); } }
		var put = function ( c, p ) { c.setTransform( 1, 0, 0, 1, p.X, p.Y ); c.drawImage( p.ao, -p.ao.width / 2, -p.ao.height / 2 ); c.drawImage( p.img, -p.img.width / 2, -p.img.height / 2 ); };
		var fringed = false, fringeNow = function () { if ( ! fringed ) { sx.setTransform( 1, 0, 0, 1, 0, 0 ); fringe( sx, W, edge, bh ); fringed = true; } };
		if ( ! animate || reduce ) {
			list.forEach( function ( p ) { put( sx, p ); } ); fringeNow(); sx.setTransform( 1, 0, 0, 1, 0, 0 ); ctx.drawImage( set, 0, 0 ); return Promise.resolve();
		}
		list.forEach( function ( p ) { p.t0 = ( H - p.Y ) / H * 2600 + rnd() * 260; } );
		list.sort( function ( a, b ) { return a.t0 - b.t0; } );
		var dur = 520, i0 = 0, start = null, lastBd = -1;
		list.forEach( function ( q, n ) { if ( q.bd ) { lastBd = n; } } );
		return new Promise( function ( res ) {
			var frame = function ( ts ) {
				if ( start === null ) { start = ts; }
				var now = ts - start;
				while ( i0 < list.length && now - list[ i0 ].t0 >= dur ) { put( sx, list[ i0 ] ); i0++; if ( i0 > lastBd ) { fringeNow(); } }
				ctx.setTransform( 1, 0, 0, 1, 0, 0 ); ctx.drawImage( set, 0, 0 );
				for ( var n = i0; n < list.length; n++ ) {
					var p = list[ n ], t = ( now - p.t0 ) / dur; if ( t < 0 ) { break; }
					var e = 1 - Math.pow( 1 - t, 3 ), sc = 1 + 0.4 * ( 1 - e ), o = 14 * ( 1 - e ) * dpr;
					ctx.setTransform( 1, 0, 0, 1, p.X, p.Y );
					ctx.globalAlpha = 0.55 * ( 1 - e ); ctx.drawImage( p.sh, -p.sh.width / 2 + o, -p.sh.height / 2 + o * 1.4 );
					ctx.globalAlpha = Math.min( 1, t * 2.5 ); ctx.scale( sc, sc ); ctx.drawImage( p.img, -p.img.width / 2, -p.img.height / 2 ); ctx.globalAlpha = 1;
				}
				if ( i0 < list.length ) { requestAnimationFrame( frame ); } else { ctx.setTransform( 1, 0, 0, 1, 0, 0 ); ctx.drawImage( set, 0, 0 ); res(); }
			};
			requestAnimationFrame( frame );
		} );
	};

	var pv = document.querySelector( '.js-pv' );
	if ( pv && typeof CanvasRenderingContext2D !== 'undefined' && CanvasRenderingContext2D.prototype.roundRect ) {
		var cv = pv.querySelector( 'canvas' ), lastW = window.innerWidth;
		patio( cv, true ).then( function () { pv.classList.add( 'is-built' ); } );
		var rz;
		window.addEventListener( 'resize', function () {
			if ( window.innerWidth === lastW ) { return; } /* phones fire resize when the address bar hides */
			lastW = window.innerWidth; clearTimeout( rz ); rz = setTimeout( function () { patio( cv, false ); }, 250 );
		} );
	}

	/* ---------------------------------------------------------------- 2. Lit after dark */
	var lit = document.querySelector( '.js-lit' );
	if ( ! lit ) { return; }
	var seq = lit.querySelector( 'canvas' ), qx = seq.getContext( '2d' ), base = lit.getAttribute( 'data-frames' );
	var NF = 48, frames = [], curP = reduce ? 1 : 0, started = false, seqBox = null;
	var ok = function ( im ) { return im && im.complete && im.naturalWidth > 0; };
	var load = function () {
		if ( started ) { return; }
		started = true;
		/* first and last frames first, so the scene shows straight away at either end */
		var order = [ 0, NF - 1 ]; for ( var n = 1; n < NF - 1; n++ ) { order.push( n ); }
		order.forEach( function ( i ) {
			var im = new Image(); im.decoding = 'async';
			im.onload = function () { if ( Math.abs( i - Math.pow( curP, 0.75 ) * ( NF - 1 ) ) < 2 ) { draw(); } };
			im.src = base + 'f' + String( i + 1 ).padStart( 3, '0' ) + '.webp'; frames[ i ] = im;
		} );
	};
	var fade = function () {
		if ( ! seqBox ) { return; }
		var W = seq.width, y = seqBox[ 0 ], dh = seqBox[ 1 ], e = dh * 0.07;
		qx.globalAlpha = 1;
		qx.fillStyle = grad( qx, 0, y, 0, y + e, '#05070b', 'rgba(5,7,11,0)' ); qx.fillRect( 0, y - 1, W, e + 1 );
		qx.fillStyle = grad( qx, 0, y + dh - e, 0, y + dh, 'rgba(5,7,11,0)', '#05070b' ); qx.fillRect( 0, y + dh - e, W, e + 1 );
	};
	var paint = function ( im, a, p ) {
		var W = seq.width, H = seq.height, iw = im.naturalWidth, ih = im.naturalHeight;
		qx.globalAlpha = a;
		if ( H > W * 0.9 ) { /* phone held upright: the whole wide frame, nothing cropped */
			var s0 = W / iw, dh0 = ih * s0, y0 = Math.round( H * 0.64 - dh0 / 2 ); qx.drawImage( im, 0, y0, W, dh0 ); seqBox = [ y0, dh0 ]; return;
		}
		seqBox = null;
		var s = Math.max( W / iw, H / ih ) * ( 1 + 0.07 * p ), dw = iw * s, dh = ih * s;
		qx.drawImage( im, ( W - dw ) / 2, ( H - dh ) * 0.6, dw, dh );
	};
	var draw = function () {
		var f = Math.pow( curP, 0.75 ) * ( NF - 1 ), i = Math.floor( f ), t = f - i, b = -1;
		for ( var d = 0; d < NF; d++ ) { if ( ok( frames[ i - d ] ) ) { b = i - d; break; } if ( ok( frames[ i + d ] ) ) { b = i + d; break; } }
		if ( b < 0 ) { return; }
		lit.classList.add( 'is-live' );
		qx.globalAlpha = 1; qx.fillStyle = '#05070b'; qx.fillRect( 0, 0, seq.width, seq.height );
		paint( frames[ b ], 1, curP );
		if ( b === i && t > 0 && ok( frames[ i + 1 ] ) ) { paint( frames[ i + 1 ], t, curP ); }
		qx.globalAlpha = 1; fade();
	};
	var size = function () { var r = seq.getBoundingClientRect(), d = Math.min( window.devicePixelRatio || 1, 2 ); seq.width = Math.round( r.width * d ); seq.height = Math.round( r.height * d ); draw(); };
	var ticking = false;
	var onScroll = function () {
		if ( ticking ) { return; }
		ticking = true;
		requestAnimationFrame( function () {
			ticking = false;
			var r = lit.getBoundingClientRect();
			curP = reduce ? 1 : Math.max( 0, Math.min( 1, -r.top / ( r.height - window.innerHeight ) ) );
			draw();
		} );
	};
	/* frames start loading when the section is two screens away */
	if ( 'IntersectionObserver' in window ) {
		new IntersectionObserver( function ( es, io ) { if ( es[ 0 ].isIntersecting ) { load(); io.disconnect(); } }, { rootMargin: '200% 0px' } ).observe( lit );
	} else { load(); }
	window.addEventListener( 'scroll', onScroll, { passive: true } );
	var rs; window.addEventListener( 'resize', function () { clearTimeout( rs ); rs = setTimeout( function () { size(); onScroll(); }, 150 ); } );
	size(); onScroll();
}() );
