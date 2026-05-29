'use strict';

(function () {
	var isEmbed = /[?&]embed=1(?:&|$)/.test(window.location.search);
	if (!isEmbed) return;

	try {
		if (!window.localStorage.lang || window.localStorage.lang === 'en') {
			window.localStorage.lang = 'es';
		}
		if (!window.localStorage.card) {
			window.localStorage.card = 'nano';
		}
	} catch (e) { /* noop */ }

	var link = document.createElement('link');
	link.rel = 'stylesheet';
	link.href = 'css/embed.css';
	document.head.appendChild(link);

	var resizeTimer = null;

	function hideLoading() {
		var el = document.querySelector('.loading');
		if (el) {
			el.classList.add('is-hidden');
			el.style.display = 'none';
			el.style.pointerEvents = 'none';
		}
		if (window.$ && typeof window.$ === 'function') {
			try {
				window.$('.loading').fadeOut('fast');
			} catch (e) { /* noop */ }
		}
	}

	function resizeWorkspace() {
		if (typeof Blockly === 'undefined' || !BlocklyDuino || !BlocklyDuino.workspace) return;
		try {
			if (typeof Blockly.svgResize === 'function') {
				Blockly.svgResize(BlocklyDuino.workspace);
			} else if (typeof BlocklyDuino.workspace.resize === 'function') {
				BlocklyDuino.workspace.resize();
			}
		} catch (e) { /* noop */ }
	}

	function scheduleResizeBurst() {
		var delays = [0, 50, 150, 350, 700, 1200];
		for (var i = 0; i < delays.length; i++) {
			(function (ms) {
				setTimeout(resizeWorkspace, ms);
			})(delays[i]);
		}
	}

	function debouncedResize() {
		if (resizeTimer) clearTimeout(resizeTimer);
		resizeTimer = setTimeout(resizeWorkspace, 150);
	}

	function bindResizeObservers() {
		var divBody = document.getElementById('divBody');
		if (typeof ResizeObserver === 'undefined') return;
		var ro = new ResizeObserver(function () {
			debouncedResize();
		});
		if (divBody) ro.observe(divBody);
	}

	window.OttoEmbed = {
		resize: resizeWorkspace,
		hideLoading: hideLoading,
		onReady: function () {
			hideLoading();
			bindResizeObservers();
			window.addEventListener('resize', debouncedResize);
			scheduleResizeBurst();
		},
	};

	window.OttoEmbedBoot = {
		start: function () {
			document.body.classList.add('embed');
			hideLoading();
			BlocklyDuino.init();
		},
	};

	document.addEventListener('DOMContentLoaded', hideLoading);
})();
