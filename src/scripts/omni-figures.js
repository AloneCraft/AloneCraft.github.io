// 図の備考(data-tip の段落)を、図の題の横の (i) へ移す。JavaScript が無いときは、段落のまま読める。
(() => {
	const ja = document.documentElement.lang === 'ja';
	const tip = Object.assign(document.createElement('div'), { className: 'k-tip', hidden: true });
	tip.setAttribute('role', 'tooltip');
	document.body.append(tip);
	let owner = null;

	const hide = () => {
		tip.hidden = true;
		owner?.setAttribute('aria-expanded', 'false');
		owner = null;
	};
	const show = (button, text) => {
		hide();
		owner = button;
		button.setAttribute('aria-expanded', 'true');
		tip.textContent = text;
		tip.hidden = false;
		const r = button.getBoundingClientRect();
		const left = Math.max(8, Math.min(document.documentElement.clientWidth - tip.offsetWidth - 8, r.left + r.width / 2 - tip.offsetWidth / 2));
		tip.style.left = `${left + scrollX}px`;
		tip.style.top = `${r.bottom + scrollY + 6}px`;
	};

	for (const note of document.querySelectorAll('.fig [data-tip]')) {
		const text = note.textContent;
		const button = Object.assign(document.createElement('button'), { type: 'button', className: 'k-info' });
		button.setAttribute('aria-label', `${ja ? '備考' : 'Note'}: ${text}`);
		button.setAttribute('aria-expanded', 'false');
		button.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 7.6v.1"/></svg>';
		button.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') show(button, text); });
		button.addEventListener('pointerleave', (e) => { if (e.pointerType === 'mouse') hide(); });
		button.addEventListener('focus', () => { if (button.matches(':focus-visible')) show(button, text); });
		button.addEventListener('blur', hide);
		button.addEventListener('click', () => show(button, text));
		note.closest('.fig').querySelector('figcaption strong').prepend(button);
		note.remove();
	}
	addEventListener('keydown', (e) => { if (e.key === 'Escape') hide(); });
	addEventListener('pointerdown', (e) => { if (owner && !owner.contains(e.target)) hide(); });
})();
