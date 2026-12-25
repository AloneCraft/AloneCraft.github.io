// 「しくみを見る」ページの図が使う小さな部品。guide-kit.js の後に読み込む。
window.LessonKit = (() => {
	const { part, el, choices } = window.GuideKit;
	const ja = document.documentElement.lang === 'ja';
	const T = (japanese, english) => (ja ? japanese : english);

	/** 線と点の図。children は [要素名, 属性, 文字]。 */
	function svg(width, height, label, ...children) {
		const make = (tag, props, ...inner) => {
			const node = document.createElementNS('http://www.w3.org/2000/svg', tag);
			for (const [k, v] of Object.entries(props)) node.setAttribute(k, v);
			node.append(...inner);
			return node;
		};
		return make('svg', { viewBox: `0 0 ${width} ${height}`, class: 'draw', role: 'img', 'aria-label': label },
			...children.map(([tag, props, text]) => make(tag, props, ...(text === undefined ? [] : [text]))));
	}
	function state(fig, good, text) {
		const box = part(fig, 'state');
		box.className = `dock-state ${good === null ? '' : good ? 'is-good' : 'is-bad'}`;
		box.textContent = text;
	}
	function verdict(fig, good, title, text) {
		const box = part(fig, 'verdict');
		box.className = `verdict ${good ? 'is-good' : 'is-bad'}`;
		box.replaceChildren(el('b', {}, title), text);
	}
	/** 答えを選ぶまで、正解を見せない。items は [名前, 正しいか, 見出し, 説明]。 */
	function quiz(fig, items) {
		const host = part(fig, 'choices'), box = part(fig, 'verdict');
		let ready = false;
		choices(host, items.map((x) => x[0]), (i) => { if (ready) verdict(fig, ...items[i].slice(1)); });
		host.querySelector('[aria-pressed=true]').setAttribute('aria-pressed', 'false');
		box.className = 'verdict';
		box.textContent = T('まだ選んでいません。', 'Nothing chosen yet.');
		ready = true;
	}
	const units = [[1e12, '兆'], [1e8, '億'], [1e4, '万']];
	/** 距離を、読みやすい言葉にする。 */
	function distance(m) {
		const round = (x) => Number(x.toPrecision(3)).toLocaleString(ja ? 'ja-JP' : 'en-US');
		if (m < 1) return `${round(m * 100)} cm`;
		if (m < 1000) return `${round(m)} m`;
		const km = m / 1000;
		if (km >= 9.46e12) {
			const ly = km / 9.46e12;
			if (ly < 1e4) return T(`${round(ly)} 光年`, `${round(ly)} light-years`);
			const [n, name] = ja ? (ly >= 1e8 ? [1e8, '億'] : [1e4, '万']) : ly >= 1e9 ? [1e9, ' billion'] : ly >= 1e6 ? [1e6, ' million'] : [1, ''];
			return T(`${round(ly / n)}${name}光年`, `${round(ly / n)}${name} light-years`);
		}
		if (km < 1e4) return `${round(km)} km`;
		if (!ja) return km >= 1e12 ? `${round(km / 1e12)} trillion km` : km >= 1e9 ? `${round(km / 1e9)} billion km` : km >= 1e6 ? `${round(km / 1e6)} million km` : `${round(km)} km`;
		const [n, name] = units.find(([x]) => km >= x);
		return `${round(km / n)}${name} km`;
	}
	return { T, svg, state, verdict, quiz, distance };
})();
