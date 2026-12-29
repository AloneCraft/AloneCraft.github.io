// 左の目次の幅を変えるつまみと、入りきらない名前のツールチップ。全製品の文書で同じ物を使う。
// 幅は同じブラウザーの中で覚え、どの製品の文書でも同じ幅にする。最初の描画の前に当てるため、head で読み込む。
(() => {
	const KEY = 'ac-tree-width', MIN = 180;
	const root = document.documentElement;
	const apply = (px) => (px >= MIN ? root.style.setProperty('--ac-tree-width', `${Math.round(px)}px`) : root.style.removeProperty('--ac-tree-width'));
	// 保存を禁じているブラウザーでは、そのページの間だけ幅が変わる。
	const load = () => { try { return Number(localStorage.getItem(KEY)); } catch { return 0; } };
	const save = (px) => { try { if (px) localStorage.setItem(KEY, String(Math.round(px))); else localStorage.removeItem(KEY); } catch {} };
	apply(load());

	function addGrip(tree) {
		const ja = root.lang !== 'en';
		const grip = document.createElement('div');
		grip.className = 'ac-tree-grip';
		if (tree.id === 'starlight__sidebar') grip.classList.add('is-starlight');
		grip.tabIndex = 0;
		grip.setAttribute('role', 'separator');
		grip.setAttribute('aria-orientation', 'vertical');
		grip.setAttribute('aria-controls', tree.id);
		grip.setAttribute('aria-label', ja ? '目次の幅' : 'Contents width');
		grip.title = ja ? 'ドラッグで目次の幅を変える(ダブルクリックで元の幅)' : 'Drag to resize the contents (double-click to reset)';
		document.body.append(grip);
		const width = () => tree.getBoundingClientRect().width;
		const limit = () => innerWidth / 2;
		let frame = 0;
		const report = () => {
			grip.setAttribute('aria-valuemin', String(MIN));
			grip.setAttribute('aria-valuemax', String(Math.round(limit())));
			grip.setAttribute('aria-valuenow', String(Math.round(width())));
		};
		const change = (px) => {
			apply(px && Math.max(MIN, Math.min(limit(), px)));
			report();
			// 本文の幅が変わるので、窓の幅が変わったときと同じように図を描き直させる。
			frame ||= requestAnimationFrame(() => { frame = 0; dispatchEvent(new Event('resize')); });
		};
		let start = null;
		grip.addEventListener('pointerdown', (e) => {
			if (e.button !== 0) return;
			start = { x: e.clientX, width: width(), moved: false };
			grip.setPointerCapture(e.pointerId);
			grip.classList.add('is-moving');
			root.classList.add('ac-tree-moving');
		});
		// ブラウザーが文字の選択や「物を運ぶ」動きを始めると、つまみの操作が途中で打ち切られる。
		grip.addEventListener('mousedown', (e) => e.preventDefault());
		grip.addEventListener('pointermove', (e) => {
			if (!start || e.clientX === start.x && !start.moved) return;
			start.moved = true;
			change(start.width + e.clientX - start.x);
		});
		const end = () => {
			if (!start) return;
			if (start.moved) save(width());
			start = null;
			grip.classList.remove('is-moving');
			root.classList.remove('ac-tree-moving');
		};
		for (const type of ['pointerup', 'pointercancel', 'lostpointercapture']) grip.addEventListener(type, end);
		const reset = () => { change(0); save(0); };
		grip.addEventListener('dblclick', reset);
		grip.addEventListener('keydown', (e) => {
			const step = { ArrowLeft: -16, ArrowRight: 16 }[e.key];
			if (step) { change(width() + step); save(width()); } else if (e.key === 'Enter') reset(); else return;
			e.preventDefault();
		});
		addEventListener('resize', report);
		report();
	}

	function addTip(tree) {
		const tip = document.createElement('div');
		tip.className = 'ac-tree-tip';
		tip.popover = 'manual'; // 狭い画面で開く目次より手前に出す
		tip.setAttribute('aria-hidden', 'true'); // 読み上げには、元の項目の文字がそのまま使われる
		document.body.append(tip);
		const hide = () => { if (tip.matches(':popover-open')) tip.hidePopover(); };
		const show = (target) => {
			const item = target.closest?.('a, summary, .ac-group');
			const label = item?.querySelector('.group-label > span') ?? item?.querySelector(':scope > span');
			if (!label || label.scrollWidth <= label.clientWidth) { hide(); return; }
			const style = getComputedStyle(label), box = label.getBoundingClientRect();
			tip.textContent = label.textContent;
			tip.style.font = style.font;
			tip.style.color = getComputedStyle(tree).color;
			tip.style.background = getComputedStyle(tree).backgroundColor;
			tip.style.maxWidth = `${Math.max(200, innerWidth - box.left - 8)}px`;
			if (!tip.matches(':popover-open')) tip.showPopover();
			const edge = getComputedStyle(tip);
			tip.style.left = `${box.left - parseFloat(edge.paddingLeft) - 1}px`;
			tip.style.top = `${Math.max(4, Math.min(innerHeight - tip.offsetHeight - 4, box.top - parseFloat(edge.paddingTop) - 1))}px`;
		};
		tree.addEventListener('pointerover', (e) => { if (e.pointerType !== 'touch') show(e.target); });
		tree.addEventListener('pointerleave', hide);
		tree.addEventListener('focusin', (e) => { if (e.target.matches(':focus-visible')) show(e.target); });
		tree.addEventListener('focusout', hide);
		tree.addEventListener('click', hide);
		addEventListener('scroll', hide, { capture: true, passive: true });
		addEventListener('keydown', (e) => { if (e.key === 'Escape') hide(); });
	}

	document.addEventListener('DOMContentLoaded', () => {
		const tree = document.getElementById('ac-menu') ?? document.getElementById('starlight__sidebar');
		if (!tree) return;
		addGrip(tree);
		addTip(tree);
	});
})();
