'use strict';

(function () {
	var isEmbed = /[?&]embed=1(?:&|$)/.test(window.location.search);
	if (!isEmbed) return;

	var DRAG_FREE = 2;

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

	function isRealWorkspaceDrag() {
		if (typeof Blockly === 'undefined') return false;
		if (Blockly.dragMode_ === DRAG_FREE && Blockly.selected && !Blockly.selected.isInFlyout) {
			return true;
		}
		return false;
	}

	function clearFlyoutSelection() {
		try {
			var toolbox = BlocklyDuino && BlocklyDuino.workspace && BlocklyDuino.workspace.toolbox_;
			var flyout = toolbox && toolbox.flyout_;
			if (!flyout || !flyout.workspace_) return;
			var blocks = flyout.workspace_.getTopBlocks(false);
			for (var i = 0; i < blocks.length; i++) {
				if (blocks[i].removeSelect) blocks[i].removeSelect();
			}
		} catch (e) { /* noop */ }
	}

	function terminateStuckDrag() {
		if (typeof Blockly === 'undefined') return;
		if (!isRealWorkspaceDrag()) return;
		try {
			if (typeof Blockly.terminateDrag_ === 'function') {
				Blockly.terminateDrag_();
			}
			if (Blockly.Touch && Blockly.Touch.clearTouchIdentifier) {
				Blockly.Touch.clearTouchIdentifier();
			}
			if (BlocklyDuino && BlocklyDuino.workspace && BlocklyDuino.workspace.setResizesEnabled) {
				BlocklyDuino.workspace.setResizesEnabled(true);
			}
			if (Blockly.selected && Blockly.selected.removeSelect) {
				Blockly.selected.removeSelect();
			}
		} catch (e) { /* noop */ }
	}

	function bindFlyoutHoverCleanup() {
		try {
			var flyoutEl = document.querySelector('.blocklyFlyout');
			if (flyoutEl) {
				flyoutEl.addEventListener('mouseleave', clearFlyoutSelection);
			}
		} catch (e) { /* noop */ }
	}

	function bindDragSafety() {
		window.addEventListener('blur', function () {
			if (isRealWorkspaceDrag()) {
				terminateStuckDrag();
			}
		}, false);

		var divBody = document.getElementById('divBody');
		if (divBody) {
			divBody.addEventListener('mouseleave', clearFlyoutSelection, false);
		}
	}

	function resizeWorkspace() {
		if (isRealWorkspaceDrag()) return;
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
		var delays = [0, 300, 1000];
		for (var i = 0; i < delays.length; i++) {
			(function (ms) {
				setTimeout(resizeWorkspace, ms);
			})(delays[i]);
		}
	}

	function debouncedResize() {
		if (isRealWorkspaceDrag()) return;
		if (resizeTimer) clearTimeout(resizeTimer);
		resizeTimer = setTimeout(resizeWorkspace, 200);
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
		terminateDrag: terminateStuckDrag,
		onReady: function () {
			hideLoading();
			bindDragSafety();
			bindFlyoutHoverCleanup();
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
