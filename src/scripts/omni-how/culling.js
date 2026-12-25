// 「見えない物を、安全に省く」のページの図。真上から見た平面で計算する。箱の決め方は RadialCullingBoundsBuilder と同じ。
(() => {
	const { part, el, choices } = window.GuideKit;
	const { T, svg, state, verdict, quiz, distance } = window.LessonKit;
	const { F, shrink } = window.OmniLesson;
	const figure = (id) => document.getElementById(id);
	const RAD = Math.PI / 180, HALF = 32 * RAD, NEAR = 0.3;
	const flat = ([x, z]) => { const [a, , b] = shrink([x, 0, z]); return [a, b]; };
	const line = (points) => `M${points.map((p) => p.map((v) => v.toFixed(2)).join(' ')).join('L')}`;
	/** 見える範囲。near から far までの台形。 */
	const view = (turn, near, far) => [[-1, near], [1, near], [1, far], [-1, far]].map(([side, z]) => { const x = side * z * Math.tan(HALF); return [x * Math.cos(turn) + z * Math.sin(turn), z * Math.cos(turn) - x * Math.sin(turn)]; });
	const box = (points) => { const [x, z] = [0, 1].map((k) => points.map((p) => p[k])), [a, b, c, d] = [Math.min(...x), Math.max(...x), Math.min(...z), Math.max(...z)]; return [[a, c], [b, c], [b, d], [a, d]]; };
	/** 2 つの凸の形が重なるか。どれかの辺の向きで離れていれば、重ならない。 */
	const meets = (a, b) => ![a, b].some((shape) => shape.some((p, i) => {
		const q = shape[(i + 1) % shape.length], n = [q[1] - p[1], p[0] - q[0]], along = (s) => s.map((v) => v[0] * n[0] + v[1] * n[1]);
		const [u, v] = [along(a), along(b)];
		return Math.max(...u) < Math.min(...v) || Math.max(...v) < Math.min(...u);
	}));
	const eyeAt = (x, y) => [['circle', { cx: x, cy: y, r: 6, class: 'f-accent' }], ['text', { x, y: y + 22, "text-anchor": "middle" }, T('目', 'Eye')]];

	// 1. 端だけを縮めた箱
	{
		const fig = figure('fig-corner'), range = part(fig, 'range'), W = 340, H = 230;
		const render = () => {
			const half = 10 ** (Number(range.value) / 10), z = 3;
			const wall = Array.from({ length: 401 }, (_, i) => { const t = (i / 200 - 1); return [Math.sign(t) * half * Math.abs(t) ** 3, z]; });   // 目の近くほど細かく分ける
			const mapped = wall.map(flat), corners = box([mapped[0], mapped[400]]), see = view(0, NEAR, 12);
			const hit = meets(corners, see), S = 19, at = ([x, y]) => [W / 2 + x * S, H - 26 - y * S];
			part(fig, 'value').textContent = distance(2 * half);
			const [c0, , c2] = corners.map(at);
			part(fig, 'stage').replaceChildren(svg(W, H, T('縮めた壁を真上から見た図', 'The compressed wall from above'),
				['path', { d: `${line(see.map(at))}Z`, class: 'view' }], ['path', { d: line(mapped.map(at)), class: `shape${hit ? '' : ' is-lost'}` }],
				['rect', { x: c0[0] - 3, y: c2[1] - 3, width: c2[0] - c0[0] + 6, height: c0[1] - c2[1] + 6, class: 'box' }],
				...[mapped[0], mapped[400]].map((p) => { const [cx, cy] = at(p); return ['circle', { cx, cy, r: 5, class: 'f-mark' }]; }), ...eyeAt(W / 2, H - 26)));
			state(fig, hit, hit ? T('箱が見える範囲に入っています。壁を描きます。', 'The box touches the view. The wall is drawn.') : T('箱が見える範囲から外れました。目の前の壁が消えます。', 'The box misses the view. The wall right in front disappears.'));
		};
		range.addEventListener('input', render);
		render();
	}

	// 2. 2 つの安全な調べ方
	{
		const fig = figure('fig-safe'), range = part(fig, 'range'), W = 340, H = 300;
		// [向き(度), 距離, 半分の大きさ]
		const things = [[0, 5, 1.2], [38, 40, 9], [75, 900, 260], [105, 12, 3], [165, 20000, 6000], [245, 3, 0.7], [250, 300, 80], [300, 6000, 1500], [335, 60, 12]].map(([a, d, r]) => ({ d, ring: Array.from({ length: 41 }, (_, i) => { const t = i * Math.PI / 20; return [d * Math.sin(a * RAD) + r * Math.cos(t), d * Math.cos(a * RAD) + r * Math.sin(t)]; }) }));
		let way = 0;
		const render = () => {
			const turn = Number(range.value) * RAD, see = view(turn, NEAR, 1e6), small = view(turn, NEAR * 0.9, 25), S = 8.6, at = ([x, y]) => [W / 2 + x * S, H / 2 - y * S];
			part(fig, 'value').textContent = T(`${range.value} 度`, `${range.value}°`);
			let seen = 0, drawn = 0, lost = 0;
			const shapes = things.map(({ ring }) => {
				const real = meets(ring, see), reach = F(Math.max(...ring.map((p) => Math.hypot(...p))));
				const use = way === 0 ? meets(box(ring), see) : meets([[-reach, -reach], [reach, -reach], [reach, reach], [-reach, reach]], small);
				seen += real; drawn += use; lost += real && !use;
				return ['path', { d: `${line(ring.map(flat).map(at))}Z`, class: `shape${use ? '' : ' is-out'}` }];
			});
			const biggest = Math.max(...things.map(({ ring }) => F(Math.max(...ring.map((p) => Math.hypot(...p)))))) * S;
			part(fig, 'stage').replaceChildren(svg(W, H, T('縮めた世界を真上から見た図', 'The compressed world from above'), ['path', { d: `${line(small.map(at))}Z`, class: 'view' }], ...shapes,
				...(way === 1 ? [['rect', { x: W / 2 - biggest, y: H / 2 - biggest, width: 2 * biggest, height: 2 * biggest, class: 'box' }]] : []), ...eyeAt(W / 2, H / 2)));
			part(fig, 'count').replaceChildren(el('tr', {}, el('th', { scope: 'row' }, T('見えている物', 'Visible')), el('td', {}, String(seen))), el('tr', {}, el('th', { scope: 'row' }, T('描く物', 'Drawn')), el('td', {}, T(`${drawn}(全部で ${things.length})`, `${drawn} of ${things.length}`))), el('tr', {}, el('th', { scope: 'row' }, T('見えるのに消えた物', 'Visible but lost')), el('td', {}, String(lost))));
			part(fig, 'note').textContent = way === 0 ? T('縮めても向きは変わりません。だから、縮める前の箱と、縮める前の見える範囲を比べれば、答えは同じです。', 'Compression keeps every direction. So comparing the original box with the original view gives the same answer.')
				: T('点線は、いちばん遠い物の箱です。どの物の箱も、目を囲みます。目の周りは必ず見える範囲に触れるので、何も省けませんが、消えることもありません。', 'The dashed square is the box of the farthest object. Every box surrounds the eye, so it always touches the view. Nothing is skipped, and nothing is lost.');
		};
		choices(part(fig, 'way'), [T('縮める前の箱', 'Original box'), T('目を囲む箱', 'Box around the eye')], (i) => { way = i; render(); });
		range.addEventListener('input', render);
		render();
	}

	// 3. 確かめる
	quiz(figure('fig-quiz'), [
		[T('描かない', 'Skip it'), false, T('目の前の物が消えるかもしれません', 'Something in front of you may vanish'), T('消えた理由は、画面からは分かりません。いちばん困る間違いです。', 'The screen gives no hint why it is gone. That is the worst kind of mistake.')],
		[T('描く', 'Draw it'), true, T('そのとおりです', 'Right'), T('Omni は、計算できないとき、目のそばの箱を渡して必ず描きます。むだになるのは、描く手間だけです。', 'When the range cannot be computed, Omni reports a box next to the eye, so the object is always drawn. The only cost is some extra work.')],
		[T('前の回と同じにする', 'Repeat the last answer'), false, T('目が動くと、間違います', 'It breaks when the eye moves'), T('前の回は見えていなくても、今は目の前にあるかもしれません。', 'What was hidden a moment ago may be right in front of you now.')]
	]);
})();
