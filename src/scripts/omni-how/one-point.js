// 「1 つの点が、画面に届くまで」のページの図。数の形は技術仕様の「論理数値の表現と精度」、流れは「レンダリングパイプライン」と同じ。
(() => {
	const { part, el, choices, stepper } = window.GuideKit;
	const { T, quiz, distance } = window.LessonKit;
	const { F } = window.OmniLesson;
	const figure = (id) => document.getElementById(id);
	const BITS = 192n, ONE = 1n << 96n;                                   // Q95.96: 整数部 95 ビット、小数部 96 ビット、符号 1 ビット
	const fixed = (m) => (BigInt(Math.round(m * 1000)) * ONE + 500n) / 1000n;   // 1 mm 単位の数を、いちばん近い刻みへ
	const places = [[T('1 m', '1 m'), 1n], [T('月', 'The Moon'), 384400000n], [T('1 光年', '1 light-year'), 9460730472580800n], [T('宇宙の端のあたり', 'Near the edge of the universe'), 440000000000000000000000000n]];
	const group = (n) => n.toString().replace(/\B(?=(\d{3})+$)/g, ',');
	/** 192 ビットの数を、1 mm まで書く。 */
	const exact = (raw) => { const mm = (raw * 1000n + ONE / 2n) >> 96n; return `${group(mm / 1000n)}.${String(mm % 1000n).padStart(3, '0')} m`; };

	// 1. 192 個の 0 と 1
	{
		const fig = figure('fig-bits'), adds = [0, 0.001, 0.01, 1];
		let at = 2, add = 0;
		const bits = (raw, size) => Array.from({ length: size }, (_, i) => Number((raw >> BigInt(size - 1 - i)) & 1n));
		const cells = (now, was, columns, point) => {
			const grid = el('div', { class: 'cells' }, ...now.map((b, i) => el('i', { class: `${b ? 'is-one' : ''}${b !== was[i] ? ' is-moved' : ''}${i === point ? ' is-point' : ''}` })));
			grid.style.gridTemplateColumns = `repeat(${columns}, 1fr)`;
			return grid;
		};
		const float = (x) => BigInt(new Uint32Array(new Float32Array([x]).buffer)[0]);
		const render = () => {
			const base = places[at][1] * ONE, moved = base + fixed(adds[add]), big = Number(places[at][1]);
			const f0 = Math.fround(big), f1 = Math.fround(f0 + adds[add]), step = 2 ** (Math.floor(Math.log2(big)) - 23);
			part(fig, 'omni').replaceChildren(cells(bits(moved, 192), bits(base, 192), 32, 96));
			part(fig, 'float').replaceChildren(cells(bits(float(f1), 32), bits(float(f0), 32), 32, -1));
			part(fig, 'omni-text').textContent = exact(moved);
			const kept = add === 0 || Math.abs((f1 - f0) - adds[add]) < adds[add] * 0.01;
			part(fig, 'float-text').textContent = add === 0 ? T(`隣の値まで、${distance(step)} あります。`, `The next value is ${distance(step)} away.`)
				: kept ? T('ほぼそのとおりに動きました。', 'It moved, almost exactly as asked.')
					: f1 === f0 ? T(`1 つも変わりません。隣の値まで、${distance(step)} あるからです。`, `Nothing changed. The next value is ${distance(step)} away.`)
						: T('動きましたが、長さが違います。', 'It moved, but not by the right amount.');
		};
		choices(part(fig, 'place'), places.map((p) => p[0]), (i) => { at = i; render(); }, 2);
		choices(part(fig, 'add'), [T('動かさない', 'No move'), '1 mm', '1 cm', '1 m'], (i) => { add = i; render(); }, 2);
	}

	// 2. 画面までの旅
	{
		const fig = figure('fig-journey'), range = part(fig, 'range');
		let at = 2, step = 0;
		const three = (v) => v.map((x) => x.toPrecision(5)).join(', ');
		const render = () => {
			// 距離は 1、2、5、10、20、50 … m。端数が出ないように、mm の整数で作る。
			const n = Number(range.value), mm = [1n, 2n, 5n][n % 3] * 10n ** BigInt(3 + Math.floor(n / 3)), eye = places[at][1] * ONE;
			const raw = [mm * 3n / 10n, mm / 10n, mm].map((x) => (x * ONE + 500n) / 1000n), rel = raw.map((x) => Number(x) / 2 ** 96);
			// いちばん大きい成分が 1 以上 2 未満になる指数。
			const k = Math.floor(Math.log2(Math.max(...rel))), m = rel.map((x) => Math.fround(x / 2 ** k));
			const len = Math.hypot(...m), far = len * 2 ** k, mapped = F(far), p = m.map((x) => x / len * mapped);
			part(fig, 'value').textContent = distance(Number(mm) / 1000);
			const list = [
				[T('本当の場所を持つ', 'Keep the true position'), T('CPU。192 ビットの数', 'CPU, 192-bit numbers'), T(`横の位置は ${exact(eye + raw[0])}`, `Sideways position: ${exact(eye + raw[0])}`)],
				[T('目の場所を引く', 'Subtract the eye'), T('CPU。まだ 192 ビットのまま', 'CPU, still 192 bits'), T(`目から見て 右 ${distance(rel[0])}、上 ${distance(rel[1])}、奥 ${distance(rel[2])}`, `Seen from the eye: ${distance(rel[0])} right, ${distance(rel[1])} up, ${distance(rel[2])} ahead`)],
				[T('小さな数と、2 倍の回数に分ける', 'Split into small numbers and a count of doublings'), T('CPU から GPU へ渡す形', 'What the CPU hands to the GPU'), T(`(${three(m)}) を ${k} 回、2 倍する`, `(${three(m)}), doubled ${k} times`)],
				[T('距離を縮める', 'Compress the distance'), T('GPU。頂点ごと', 'GPU, per vertex'), T(`${distance(far)} → ${mapped.toFixed(3)}。向きは変えない`, `${distance(far)} → ${mapped.toFixed(3)}, same direction`)],
				[T('画面に映す', 'Project to the screen'), 'GPU', T(`横 ${(p[0] / p[2]).toFixed(4)}、縦 ${(p[1] / p[2]).toFixed(4)}。縮める前の割り算は 横 ${(rel[0] / rel[2]).toFixed(4)}、縦 ${(rel[1] / rel[2]).toFixed(4)} で、同じ`, `x ${(p[0] / p[2]).toFixed(4)}, y ${(p[1] / p[2]).toFixed(4)}. Without compression: x ${(rel[0] / rel[2]).toFixed(4)}, y ${(rel[1] / rel[2]).toFixed(4)}. The same`)],
				[T('光を計算する', 'Compute the light'), T('GPU。画素ごと', 'GPU, per pixel'), T(`縮めた ${mapped.toFixed(3)} ではなく、元の ${distance(far)} を使う`, `Uses the original ${distance(far)}, not the compressed ${mapped.toFixed(3)}`)]
			];
			part(fig, 'journey').replaceChildren(...list.map(([title, where, text], i) => el('li', { class: i === step ? 'is-now' : i > step ? 'is-later' : '' }, el('b', {}, `${i + 1}. ${title}`), el('small', {}, where), el('br'), el('span', {}, i > step ? '…' : text))));
		};
		choices(part(fig, 'place'), places.map((p) => p[0]), (i) => { at = i; render(); }, 2);
		range.addEventListener('input', render);
		stepper(fig, 6, (i) => { step = i; render(); });
	}

	// 3. 確かめる
	quiz(figure('fig-quiz'), [
		[T('位置も絵も変わらない', 'Neither position nor picture'), false, T('位置は変わります', 'The position does change'), T('192 ビットの刻みは、宇宙のどこでも同じ細かさです。1 mm は、きちんと残ります。', 'The 192-bit grid is equally fine everywhere, so the 1 mm is kept.')],
		[T('位置は変わり、絵は変わらない', 'Position yes, picture no'), true, T('そのとおりです', 'Right'), T('位置には 1 mm が残ります。でも、1 光年先の 1 mm は、画面の 1 点よりずっと小さいので見えません。近づいていけば、動いた場所に見えます。', 'The 1 mm is stored. But at one light-year it is far smaller than a pixel. Fly closer, and you find the object in its new place.')],
		[T('位置も絵も変わる', 'Both change'), false, T('絵は変わりません', 'The picture does not change'), T('1 光年先の 1 mm は、画面の 1 点よりずっと小さいからです。', 'One millimeter at one light-year is far smaller than a pixel.')]
	]);
})();
