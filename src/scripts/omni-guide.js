// 「図で分かる Omni」の図の動き。写像の式は技術仕様と同じ F(d) = log2(1 + d·M)。
(() => {
	const { part, el, choices, statusMap } = window.GuideKit;
	const ja = document.documentElement.lang === 'ja';
	const T = (japanese, english) => (ja ? japanese : english);
	const fig = (id) => document.getElementById(id);
	const NS = 'http://www.w3.org/2000/svg';
	const s = (tag, props = {}, ...children) => {
		const node = document.createElementNS(NS, tag);
		for (const [k, v] of Object.entries(props)) node.setAttribute(k, v);
		node.append(...children);
		return node;
	};
	const F = (d, m = 1) => Math.log2(1 + d * m);
	const sup = (n) => String(n).replace(/[-0-9]/g, (c) => (c === '-' ? '⁻' : '⁰¹²³⁴⁵⁶⁷⁸⁹'[c]));
	const power = (d) => {
		const e = Math.floor(Math.log10(d));
		return `${(d / 10 ** e).toFixed(1)}×10${sup(e)} m`;
	};
	const length = (m) => {
		if (m === 0) return '0 cm';
		if (m < 1e-6) return T('ほぼ 0', 'almost 0');
		if (m < 0.01) return `${(m * 1000).toPrecision(2)} mm`;
		if (m < 1) return `${Number((m * 100).toPrecision(3))} cm`;
		if (m < 1000) return `${Number(m.toPrecision(3))} m`;
		if (m < 1e8) return `${Number((m / 1000).toPrecision(3)).toLocaleString()} km`;
		return power(m);
	};
	const places = [
		[T('1 km', '1 km'), 1e3],
		[T('100 km（宇宙の入口）', '100 km (edge of space)'), 1e5],
		[T('地球の半径', "Earth's radius"), 6.4e6],
		[T('月までの距離', 'Distance to the Moon'), 3.84e8],
		[T('太陽までの距離', 'Distance to the Sun'), 1.496e11]
	];
	const spacing = (d) => 2 ** (Math.floor(Math.log2(d)) - 23);

	// 1. 場所の目盛り
	{
		const f = fig('fig-grid');
		const range = part(f, 'range');
		let at = 2;
		function render() {
			const step = spacing(places[at][1]);
			// 目盛りが粗い場所では、物差しとつまみの幅を目盛り 4 つ分に広げる。2 m のままだと上の丸が一度も動かない。
			const span = Math.max(2, step * 4);
			const moved = (Number(range.value) / Number(range.max)) * span;
			const X = (m) => 40 + (m / span) * 620;
			const snapped = Math.round(moved / step) * step;
			part(f, 'value').textContent = length(moved);
			const ticks = [];
			if (step / span >= 0.01) for (let m = 0; m <= span * 1.0001; m += step) ticks.push(s('line', { x1: X(m), x2: X(m), y1: 48, y2: 72, class: 'l-ink' }));
			part(f, 'stage').replaceChildren(s('svg', { viewBox: '0 0 700 190', class: 'draw', role: 'img', 'aria-label': T('動かした物の位置', 'Position of the moved object') },
				s('text', { x: 40, y: 24 }, T('ふつうの小数（float）', 'Ordinary float')),
				s('line', { x1: X(0), x2: X(span), y1: 60, y2: 60, class: 'l-line' }), ...ticks,
				s('circle', { cx: X(Math.min(snapped, span)), cy: 60, r: 12, class: 'f-mark' }),
				s('text', { x: 40, y: 122 }, 'Omni'),
				s('line', { x1: X(0), x2: X(span), y1: 152, y2: 152, class: 'l-line' }),
				s('circle', { cx: X(moved), cy: 152, r: 12, class: 'f-value' }),
				s('text', { x: X(0), y: 184, class: 't-muted', 'text-anchor': 'middle' }, '0'),
				s('text', { x: X(span / 2), y: 184, class: 't-muted', 'text-anchor': 'middle' }, length(span / 2)),
				s('text', { x: X(span), y: 184, class: 't-muted', 'text-anchor': 'middle' }, length(span))));
			const gap = Math.abs(snapped - moved);
			part(f, 'detail').textContent = T(
				`float の目盛りは ${length(step)} おきです。${gap < 0.005 ? 'この動きなら、ほとんどずれません。' : `${length(gap)} ずれました。`}${span > 2 ? `目盛りが粗いので、物差しを ${length(span)} に広げています。` : ''}`,
				`Float positions are ${length(step)} apart here. ${gap < 0.005 ? 'This movement is almost exact.' : `The object is off by ${length(gap)}.`}${span > 2 ? ` The ruler is widened to ${length(span)} because the grid is coarse.` : ''}`);
		}
		choices(part(f, 'places'), places.map((p) => p[0]), (i) => { at = i; render(); }, at);
		range.addEventListener('input', render);
	}

	// 2. 2 本の物差し
	{
		const f = fig('fig-ruler');
		const things = [
			[T('人の背の高さ', 'A person'), 1.7, true],
			[T('富士山の高さ', 'Mount Fuji'), 3776, true],
			[T('月まで', 'To the Moon'), 3.84e8, true],
			[T('太陽まで', 'To the Sun'), 1.496e11, false],
			[T('隣の恒星まで', 'To the nearest star'), 4.0e16, false],
			[T('天の川の直径', 'Milky Way'), 9.5e20, false],
			[T('観測できる宇宙の端', 'Edge of the observable universe'), 4.4e26, false]
		];
		const host = part(f, 'things');
		const X = (p) => 30 + p * 6.4;
		const lane = (y, title, mark, points) => [
			s('text', { x: 30, y: y - 34 }, title),
			s('line', { x1: X(0), x2: X(100), y1: y, y2: y, class: 'l-ink' }),
			...points.map(([, p]) => s('circle', { cx: X(p), cy: y, r: 11, class: mark })),
			// 重なった物は、番号を「1・2」のようにまとめて書く。
			...points.reduce((groups, [n, p]) => {
				const last = groups.at(-1);
				if (last && p - last.p < 3) last.names.push(n);
				else groups.push({ p, names: [n] });
				return groups;
			}, []).map((g) => s('text', { x: g.names.length > 1 ? X(g.p) + 16 : X(g.p), y: g.names.length > 1 ? y - 14 : y + 5, 'text-anchor': g.names.length > 1 ? 'start' : 'middle', style: 'font-size:13px' }, g.names.join('・')))
		];
		function render() {
			const shown = things.map((t, i) => [i + 1, ...t]).filter((t) => t[3]);
			const far = Math.max(...shown.map((t) => t[2]));
			const rows = shown.map(([n, name, d]) => [n, name, d, (d / far) * 100, (F(d) / F(far)) * 100]);
			part(f, 'stage').replaceChildren(s('svg', { viewBox: '0 0 700 190', class: 'draw', role: 'img', 'aria-label': T('2 本の物差し', 'Two rulers') },
				...lane(60, T('ふつうの物差し', 'Ordinary ruler'), 'f-mark', rows.map((r) => [r[0], r[3]])),
				...lane(155, T('Omni の物差し（対数）', "Omni's ruler (logarithmic)"), 'f-value', rows.map((r) => [r[0], r[4]]))));
			const pct = (p) => (p > 0 && p < 0.1 ? T('ほぼ 0%', 'almost 0%') : `${p.toFixed(1)}%`);
			part(f, 'table').replaceChildren(el('table', { class: 'bits' },
				el('thead', {}, el('tr', {}, ...[T('物', 'Thing'), T('長さ', 'Length'), T('ふつう', 'Ordinary'), 'Omni'].map((h) => el('th', { scope: 'col' }, h)))),
				el('tbody', {}, ...rows.map(([n, name, d, a, b]) => el('tr', {}, el('td', {}, `${n}. ${name}`), el('td', {}, d < 1e5 ? `${d.toLocaleString()} m` : power(d)), el('td', {}, pct(a)), el('td', {}, pct(b)))))));
			const crowded = rows.filter((r) => r[3] < 1).length;
			part(f, 'detail').textContent = crowded > 1
				? T(`ふつうの物差しでは、${crowded} 個が左の端に重なります。Omni の物差しでは分かれて見えます。`, `On the ordinary ruler, ${crowded} things overlap at the left end. On Omni's ruler they stay apart.`)
				: T('近い物どうしなら、ふつうの物差しでも足ります。', 'For things of similar size, the ordinary ruler is enough.');
			[...host.children].forEach((b, i) => {
				b.setAttribute('aria-pressed', String(things[i][2]));
				b.disabled = things[i][2] && shown.length === 1;
			});
		}
		host.replaceChildren(...things.map((t) => el('button', { type: 'button', onclick: () => { t[2] = !t[2]; render(); } }, t[0])));
		render();
	}

	// 3. 線の上で引き寄せる
	{
		const f = fig('fig-rays');
		const range = part(f, 'range');
		const eye = [40, 150];
		const objects = [[-0.34, 150, 9], [-0.12, 330, 16], [0.1, 520, 26], [0.3, 610, 30]];
		const compress = (d) => (F(d, 0.03) / F(620, 0.03)) * 250;
		const at = (angle, d) => [eye[0] + Math.cos(angle) * d, eye[1] + Math.sin(angle) * d];
		function render() {
			const t = Number(range.value) / 100;
			part(f, 'value').textContent = `${range.value}%`;
			const screenX = 95;
			part(f, 'stage').replaceChildren(s('svg', { viewBox: '0 55 700 315', class: 'draw', role: 'img', 'aria-label': T('目から物へ向かう線', 'Lines from the eye to the objects') },
				...objects.flatMap(([angle, d, r]) => {
					const now = d + (compress(d) - d) * t;
					const [x0, y0] = at(angle, d);
					const [x, y] = at(angle, now);
					return [s('line', { x1: eye[0], y1: eye[1], x2: x0, y2: y0, class: 'l-line' }),
						s('circle', { cx: x0, cy: y0, r, class: 'f-bg' }),
						s('circle', { cx: x, cy: y, r: (r * now) / d, class: 'f-value' }),
						s('circle', { cx: screenX, cy: eye[1] + Math.tan(angle) * (screenX - eye[0]), r: 4, class: 'f-accent' })];
				}),
				s('line', { x1: screenX, x2: screenX, y1: 90, y2: 210, class: 'l-accent' }),
				s('text', { x: screenX, y: 80, 'text-anchor': 'middle' }, T('画面', 'Screen')),
				s('circle', { cx: eye[0], cy: eye[1], r: 8, class: 'f-muted' }),
				s('text', { x: eye[0], y: eye[1] + 30, 'text-anchor': 'middle' }, T('目', 'Eye'))));
			part(f, 'detail').textContent = t === 0
				? T('いまは、本当の場所に描いています。', 'Objects are at their true positions.')
				: T('物は手前へ動きました。画面の上の点は、動いていません。', 'The objects moved closer. The points on the screen did not move.');
		}
		range.addEventListener('input', render);
		render();
	}

	// 4. 引き算と、桁を減らす順番
	{
		const f = fig('fig-order');
		const cm = (m) => `${Number((m * 100).toFixed(2))} cm`;
		choices(part(f, 'places'), places.map((p) => p[0]), (i) => {
			const d = places[i][1];
			const wrong = Math.fround(d + 0.3) - Math.fround(d);
			const right = Math.fround(0.3);
			const card = (key, title, value) => {
				const good = Math.abs(value - 0.3) < 0.001;
				return el('div', { class: `result ${good ? 'is-good' : 'is-bad'}` }, el('span', { class: key }, title), el('b', {}, cm(value)),
					el('span', {}, good ? T('ほぼ正しい', 'Nearly exact') : T(`${cm(Math.abs(value - 0.3))} ずれた`, `Off by ${cm(Math.abs(value - 0.3))}`)));
			};
			part(f, 'result').replaceChildren(
				card('key-standard', T('桁を減らしてから、引く', 'Drop digits, then subtract'), wrong),
				card('key-omni', T('引いてから、桁を減らす（Omni）', 'Subtract, then drop digits (Omni)'), right));
		}, 2);
	}

	// 5. 遠くの大きな球は、皿の形になる
	{
		const f = fig('fig-thin');
		const range = part(f, 'range');
		const F = (d) => Math.log2(1 + d);
		const angle = Math.PI / 6; // 目から見た、球の半径の角度
		const eye = [395, 140]; // 右の絵での、目の場所
		const near = 25, far = 85; // 球のふちの高さ(絵の上の長さ)の、いちばん小さい値と大きい値
		const eyeRadius = 92; // 左の「目から見た形」の半径。距離を変えても変わらない。
		const at = (x, y) => `${(eye[0] + x).toFixed(2)},${(eye[1] - y).toFixed(2)}`;
		function render() {
			const d = 10 ** (Number(range.value) / 10);
			const rim = F(d * Math.cos(angle));
			// 縮めた後の距離が遠いほど、目から遠くに描く。近い球も見えるように、下駄をはかせる。
			const half = near + (far - near) * (F(d) / F(10 ** (Number(range.max) / 10)));
			const scale = half / (rim * Math.sin(angle));
			let top = 0;
			// 目から同じ向きに見える、球の手前の点と奥の点を、それぞれ縮める。
			const front = [];
			const back = [];
			for (let i = -60; i <= 60; i++) {
				const a = Math.asin(Math.sin(angle) * Math.sin((i / 60) * (Math.PI / 2)));
				const h = Math.sqrt(Math.max(0, Math.sin(angle) ** 2 - Math.sin(a) ** 2));
				const put = (r) => {
					top = Math.max(top, F(r) * Math.sin(a));
					return at(F(r) * scale * Math.cos(a), F(r) * scale * Math.sin(a));
				};
				front.push(put(d * (Math.cos(a) - h)));
				back.unshift(put(d * (Math.cos(a) + h)));
			}
			const center = half / (Math.sin(angle) * Math.cos(angle));
			const radius = center * Math.sin(angle);
			const nearest = F(d * (1 - Math.sin(angle)));
			const thick = (2 * top) / (F(d * (1 + Math.sin(angle))) - nearest);
			const dent = (nearest - rim * Math.cos(angle)) / (2 * rim * Math.sin(angle));
			part(f, 'value').textContent = d < 1e5 ? length(d) : power(d);
			part(f, 'stage').replaceChildren(s('svg', { viewBox: '0 0 700 256', class: 'draw', role: 'img', 'aria-label': T('目から見た球と、縮めた世界で切った断面', 'The sphere from the eye, and its cross-section in the compressed world') },
				s('text', { x: 175, y: 24, 'text-anchor': 'middle' }, T('目から見た形', 'From the eye')),
				s('circle', { cx: 175, cy: eye[1], r: eyeRadius, class: 'f-value' }),
				s('text', { x: 535, y: 24, 'text-anchor': 'middle' }, T('縮めた世界を、横から切った形', 'Compressed world, side view')),
				s('path', { d: `M${at(far / Math.tan(angle), far)}L${at(0, 0)}L${at(far / Math.tan(angle), -far)}`, class: 'l-line' }),
				s('circle', { cx: eye[0] + center, cy: eye[1], r: radius, class: 'l-line', 'stroke-dasharray': '4 4' }),
				s('polygon', { points: [...front, ...back].join(' '), class: 'f-value' }),
				s('circle', { cx: eye[0], cy: eye[1], r: 5, class: 'f-value' }),
				s('text', { x: eye[0], y: eye[1] + 26, 'text-anchor': 'middle', class: 't-muted' }, T('目', 'Eye')),
				s('text', { x: 535, y: 251, 'text-anchor': 'middle', class: 't-muted' }, T('点線は、縮めない場合の形', 'Dashed: uncompressed'))));
			const shape = thick < 1.05
				? T('近いので、元の球とほとんど同じ形です。', 'It is near, so the shape is almost the original sphere.')
				: dent < -0.03
				? T('手前の面は、まだ目の側へふくらんでいます。', 'The near side still bulges toward the eye.')
				: dent < 0.03
					? T('手前の面が、ほとんど平らになりました。', 'The near side is now almost flat.')
					: T('ふちが目の側へ出て、真ん中がへこんだ皿の形です。', 'The rim comes toward the eye and the middle is hollow, like a dish.');
			const real = d < 1e5 ? length(d) : power(d);
			part(f, 'detail').textContent = T(
				`${shape}${thick < 1.05 ? '' : `厚みは、縦の約 ${thick.toFixed(1)} 分の 1 です。`}目から球の中心までは ${real}、縮めた世界では ${length(F(d))} です。`,
				`${shape} ${thick < 1.05 ? '' : `Its thickness is about 1/${thick.toFixed(1)} of its height. `}The center is ${real} from the eye; in the compressed world, ${length(F(d))}.`);
		}
		range.addEventListener('input', render);
		render();
	}

	// 6. 使える組み合わせ
	{
		const f = fig('fig-compat');
		const targets = [
			[T('Windows（Direct3D 12）', 'Windows (Direct3D 12)'), 'ok'],
			[T('ブラウザー（WebGPU）', 'Browser (WebGPU)'), 'ok'],
			[T('ブラウザー（WebGL 2）', 'Browser (WebGL 2)'), 'no'],
			[T('スマートフォン', 'Phones and tablets'), 'no'],
			['macOS / Linux / Direct3D 11', 'untested']
		];
		const paths = [['Forward+', 'ok'], ['Forward', 'ok'], ['Deferred', 'no']];
		let target = 0;
		let path = 0;
		function render() {
			const verdict = part(f, 'verdict');
			const states = [targets[target][1], paths[path][1]];
			const [kind, title, text] = states.includes('no')
				? ['is-bad', T('× 使えません', '× Not supported'), T('この組み合わせでは、組み立てが止まります。', 'The build stops with this combination.')]
				: states.includes('untested')
					? ['', T('？ 未検証です', '? Not tested'), T('組み立ては止まりませんが、正しく描けるかを確かめていません。', 'The build is not stopped, but correct rendering has not been verified.')]
					: ['is-good', T('○ 使えます', '○ Supported'), paths[path][0] === 'Forward'
						? T('ただし、まとめて描く速い方法（Scene BRG）は使わず、ふつうの方法で描きます。', 'However, the faster batched path (Scene BRG) is not used; objects are drawn the normal way.')
						: T('まとめて描く速い方法（Scene BRG）も使えます。', 'The faster batched path (Scene BRG) is also available.')];
			verdict.className = `verdict ${kind}`;
			verdict.replaceChildren(el('b', {}, title), `${targets[target][0]} × ${paths[path][0]}${T('。', '. ')}${text}`);
		}
		choices(part(f, 'targets'), targets.map((x) => x[0]), (i) => { target = i; render(); });
		choices(part(f, 'paths'), paths.map((x) => x[0]), (i) => { path = i; render(); });
	}

	// 7. いまの立ち位置
	statusMap(fig('fig-map'), [
		['done', T('Windows と Direct3D 12', 'Windows with Direct3D 12'), T('Forward と Forward+ で確かめました。', 'Verified with Forward and Forward+.')],
		['done', T('ブラウザー（WebGPU）', 'Browser (WebGPU)'), T('見本の作品で確かめました。', 'Verified with the demos.')],
		['done', T('いつもの材質と光', 'Familiar materials and lights'), T('URP の標準の材質を、変換して使えます。', 'Standard URP materials can be converted and used.')],
		['untested', 'macOS / Linux / Direct3D 11', T('確かめた記録がありません。', 'No verification record yet.')],
		['untested', T('描画の重さ', 'Rendering cost'), T('条件をそろえた測定を、まだ公開していません。', 'Controlled measurements have not been published.')],
		['idea', T('Unity の物理演算とのつなぎ方', "Connecting to Unity's physics"), T('0.1 では検証中です。', 'Being tested in 0.1.')],
		['done', 'Unity 6000.7', T('今の開発版で確かめました。公開中の v0.1.0 は 6000.6 向けです。', 'Verified with the current development version. The published v0.1.0 targets 6000.6.')],
		['no', T('スマートフォン', 'Phones and tablets'), T('Android と iOS では、組み立てが止まります。', 'Builds for Android and iOS stop.')],
		['no', 'Deferred / 2D / WebGL 2', T('0.1 の対象ではありません。', 'Outside the scope of 0.1.')]
	], ja ? { done: '確認済み', untested: '未検証', idea: '検証中', no: '対応していない' } : { done: 'Verified', untested: 'Not verified', idea: 'Being tested', no: 'Not supported' }, T('すべて', 'All'));
})();
