'use strict';

(function () {
	var isEmbed = /[?&]embed=1(?:&|$)/.test(window.location.search);
	if (!isEmbed) return;

	var link = document.createElement('link');
	link.rel = 'stylesheet';
	link.href = 'css/embed.css';
	document.head.appendChild(link);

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
		var header = document.getElementById('header');
		if (header) {
			document.documentElement.style.setProperty('--otto-toolbar-h', header.offsetHeight + 'px');
		}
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

	function applyEmbedDefaults() {
		try {
			if (!window.localStorage.lang || window.localStorage.lang === 'en') {
				window.localStorage.lang = 'es';
			}
			if (!window.localStorage.card) {
				window.localStorage.card = 'nano';
			}
		} catch (e) { /* noop */ }
	}

	function bindResizeObservers() {
		var header = document.getElementById('header');
		var divBody = document.getElementById('divBody');
		if (typeof ResizeObserver === 'undefined') return;
		var ro = new ResizeObserver(function () {
			resizeWorkspace();
		});
		if (header) ro.observe(header);
		if (divBody) ro.observe(divBody);
	}

	window.OttoEmbed = {
		resize: resizeWorkspace,
		hideLoading: hideLoading,
		onReady: function () {
			applyEmbedDefaults();
			hideLoading();
			bindResizeObservers();
			window.addEventListener('resize', resizeWorkspace);
			scheduleResizeBurst();
		},
	};

	window.OttoEmbedBoot = {
		start: function () {
			document.body.classList.add('embed');
			hideLoading();
			applyEmbedDefaults();
			BlocklyDuino.init();
		},
	};

	document.addEventListener('DOMContentLoaded', hideLoading);
})();
