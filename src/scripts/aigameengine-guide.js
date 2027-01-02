// 「図で分かる AIGameEngine」の図の動き。
(() => {
	const { part, el, choices, stepper, statusMap } = window.GuideKit;
	const fig = (id) => document.getElementById(id);
	const NS = 'http://www.w3.org/2000/svg';
	const s = (tag, props = {}, ...children) => {
		const node = document.createElementNS(NS, tag);
		for (const [k, v] of Object.entries(props)) node.setAttribute(k, v);
		node.append(...children);
		return node;
	};

	// 1. 画面と文字
	{
		const f = fig('fig-scene');
		const objects = [
			{ name: 'Player', label: '人', r: -2, f: -1, shape: 'circle' },
			{ name: 'Box', label: '箱', r: 1.5, f: 1, shape: 'rect' },
			{ name: 'Goal', label: '旗', r: 4, f: -2, shape: 'flag' }
		];
		let at = 0;
		const X = (r) => 350 + r * 60;
		const Y = (v) => 210 - v * 60;
		const draw = (o, on) => {
			const cls = on ? 'f-value' : 'f-name';
			const x = X(o.r);
			const y = Y(o.f);
			const body = o.shape === 'circle' ? s('circle', { cx: x, cy: y, r: 20, class: cls })
				: o.shape === 'rect' ? s('rect', { x: x - 22, y: y - 22, width: 44, height: 44, class: cls })
					: s('path', { d: `M${x - 14} ${y + 22} V${y - 24} L${x + 20} ${y - 10} L${x - 14} ${y + 4}`, class: cls });
			return [body, s('text', { x, y: y + 42, 'text-anchor': 'middle' }, o.label)];
		};
		function render() {
			const o = objects[at];
			part(f, 'r').value = o.r;
			part(f, 'f').value = o.f;
			part(f, 'r-value').textContent = `${o.r} m`;
			part(f, 'f-value').textContent = `${o.f} m`;
			const grid = [];
			for (let r = -5; r <= 5; r++) grid.push(s('line', { x1: X(r), x2: X(r), y1: Y(3), y2: Y(-3), class: 'l-line' }));
			for (let v = -3; v <= 3; v++) grid.push(s('line', { x1: X(-5), x2: X(5), y1: Y(v), y2: Y(v), class: 'l-line' }));
			part(f, 'stage').replaceChildren(s('svg', { viewBox: '0 0 700 450', class: 'draw', role: 'img', 'aria-label': '真上から見た場面' }, ...grid, ...objects.flatMap((x, i) => draw(x, i === at))));
			part(f, 'code').textContent = `{\n  "name": "${o.name}",\n  "components": [\n    {\n      "type": "AIGameEngine.Entities.Transform",\n      "members": {\n        "Position": { "R": ${o.r}, "U": 0, "F": ${o.f} }\n      }\n    }\n  ]\n}`;
		}
		for (const key of ['r', 'f']) part(f, key).addEventListener('input', (e) => { objects[at][key] = Number(e.target.value); render(); });
		choices(part(f, 'objects'), objects.map((o) => o.label), (i) => { at = i; render(); });
	}

	// 2. 部品を付けて、玉を落とす
	{
		const f = fig('fig-parts');
		const mesh = part(f, 'mesh');
		const collider = part(f, 'collider');
		const detail = part(f, 'detail');
		const top = 40;
		const floor = 190;
		let frame = 0;
		const draw = (y) => part(f, 'stage').replaceChildren(s('svg', { viewBox: '0 0 700 270', class: 'draw', role: 'img', 'aria-label': '玉と床' },
			mesh.checked ? s('rect', { x: 200, y: floor, width: 300, height: 24, class: 'f-name' }) : '',
			collider.checked ? s('rect', { x: 196, y: floor - 4, width: 308, height: 32, class: 'l-accent', 'stroke-dasharray': '7 5' }) : '',
			s('circle', { cx: 350, cy: y, r: 18, class: 'f-value' }),
			collider.checked ? s('text', { x: 520, y: floor + 18 }, 'ぶつかる範囲') : ''));
		const result = () => {
			const seen = mesh.checked ? '見える床' : '見えない床';
			if (!mesh.checked && !collider.checked) return '部品がないので、床は何もしません。玉は落ちていきます。';
			return collider.checked ? `玉は、${seen}の上で止まりました。` : '床は見えますが、ぶつかりません。玉はすり抜けました。';
		};
		function ready() {
			cancelAnimationFrame(frame);
			draw(top);
			detail.textContent = '「落とす」を押してください。';
		}
		part(f, 'drop').addEventListener('click', () => {
			cancelAnimationFrame(frame);
			const end = collider.checked ? floor - 22 : 300;
			const finish = () => { draw(end); detail.textContent = result(); };
			if (matchMedia('(prefers-reduced-motion: reduce)').matches) { finish(); return; }
			detail.textContent = '落ちています。';
			const start = performance.now();
			const step = (now) => {
				const t = (now - start) / 1000;
				const y = top + 420 * t * t;
				if (y >= end) { finish(); return; }
				draw(y);
				frame = requestAnimationFrame(step);
			};
			frame = requestAnimationFrame(step);
		});
		mesh.addEventListener('change', ready);
		collider.addEventListener('change', ready);
		ready();
	}

	// 3. AI に頼むと
	{
		const f = fig('fig-loop');
		const steps = [
			['探す', '場面の目次だけを読む', 'scene_outline', '全部は読まず、物の名前と番号だけを受け取ります。合い札も一緒に受け取ります。', '人（番号 7a3f…）\n箱（番号 19c0…）\n合い札 A1'],
			['読む', '人の部品を読む', 'inspect_node', '必要な 1 つだけを読みます。歩く速さが分かりました。', '"WalkSpeed": 6'],
			['直す', '速さを書き換える', 'set_component_member', '合い札を添えて保存します。1 つの値だけが変わります。', '"WalkSpeed": 9'],
			['組み立てる', 'ゲームに変える', 'build_game', '書き間違いがあれば、ここで見つかります。AI は知らせを読んで直します。', '組み立て: 成功'],
			['試す', '決めた長さだけ遊ぶ', 'playtest_game', '画面に出さずに動かし、絵と報告を受け取ります。', '絵: 1 枚（PNG）\n報告: 1 つ（JSON）']
		];
		const items = steps.map(([name, sub]) => el('li', {}, el('b', {}, name), el('span', {}, sub)));
		part(f, 'flow').replaceChildren(...items);
		stepper(f, steps.length, (i) => {
			items.forEach((li, j) => { li.classList.toggle('is-on', j === i); li.classList.toggle('is-off', j > i); });
			part(f, 'title').textContent = `使う道具: ${steps[i][2]}`;
			part(f, 'explain').textContent = steps[i][3];
			part(f, 'code').textContent = steps[i][4];
		});
	}

	// 4. 合い札
	{
		const f = fig('fig-revision');
		const both = (walk, jump) => `速さ ${walk}・高さ ${jump}`;
		const story = (guard) => [
			{ file: [6, 4, 'A1'], you: [6, 4], ai: [6, 4], text: 'あなたと AI が、同じファイルを読みました。', kind: '' },
			{ file: [9, 4, 'B2'], you: [9, 4], ai: [6, 4], text: 'あなたが、歩く速さを 9 にして保存しました。AI の手元は、古いままです。', kind: '' },
			guard
				? { file: [9, 4, 'B2'], you: [9, 4], ai: [6, 5], text: 'AI が、跳ぶ高さを 5 にして保存しようとしました。合い札が A1 なので、断られました。', kind: '', head: '「他の編集が保存されています。再読込して変更を統合してください。」' }
				: { file: [6, 5, 'C3'], you: [9, 4], ai: [6, 5], text: 'AI が、跳ぶ高さを 5 にして保存しました。古い速さも、一緒に書き戻しました。', kind: 'is-bad', head: '× あなたの「速さ 9」が消えました' },
			guard
				? { file: [9, 5, 'C3'], you: [9, 4], ai: [9, 5], text: 'AI が読み直し、自分の直しだけを足して保存しました。', kind: 'is-good', head: '○ 両方の変更が残りました' }
				: { file: [6, 5, 'C3'], you: [9, 4], ai: [6, 5], text: 'だれにも知らせがないので、気付くのは遊んだあとです。', kind: 'is-bad', head: '× 消えたまま進みます' }
		];
		let guard = true;
		let at = 0;
		const panel = (title, value, note) => el('div', { class: 'result' }, el('span', {}, title), el('b', {}, value), el('span', {}, note));
		function render() {
			const x = story(guard)[at];
			part(f, 'panels').replaceChildren(
				panel('ファイル', both(x.file[0], x.file[1]), guard ? `合い札 ${x.file[2]}` : '合い札なし'),
				panel('あなたの手元', both(...x.you), ''), panel('AI の手元', both(...x.ai), ''));
			const verdict = part(f, 'verdict');
			verdict.className = `verdict ${x.kind}`;
			verdict.replaceChildren(...(x.head ? [el('b', {}, x.head)] : []), x.text);
		}
		stepper(f, 4, (i) => { at = i; render(); });
		choices(part(f, 'modes'), ['合い札なし', '合い札あり'], (i) => { guard = i === 1; render(); });
	}

	// 5. 計算の回数
	{
		const f = fig('fig-tick');
		const rates = [60, 120];
		const range = part(f, 'range');
		let rate = 60;
		const span = 0.25;
		const X = (t) => 40 + (t / span) * 620;
		const Y = (t) => 200 - (2 * t - 4.9 * t * t) * 700;
		function render() {
			const split = 2 ** Number(range.value);
			const perSecond = rate * split;
			part(f, 'value').textContent = split === 1 ? '分けない' : `${split} 個`;
			const line = Array.from({ length: 101 }, (_, i) => `${X((i / 100) * span)},${Y((i / 100) * span)}`).join(' ');
			const n = Math.round(span * perSecond);
			const dots = Array.from({ length: n + 1 }, (_, i) => s('circle', { cx: X(i / perSecond), cy: Y(i / perSecond), r: n > 200 ? 2 : n > 60 ? 3 : 5, class: 'f-accent' }));
			part(f, 'stage').replaceChildren(s('svg', { viewBox: '0 0 700 230', class: 'draw', role: 'img', 'aria-label': '投げた玉の道すじと、計算した場所' }, s('polyline', { points: line, class: 'l-line' }), ...dots));
			const card = (title, value) => el('div', { class: 'result' }, el('span', {}, title), el('b', {}, value));
			part(f, 'result').replaceChildren(card('1 秒の計算', `${perSecond.toLocaleString()} 回`), card('計算の間隔', `${(1000 / perSecond).toFixed(2)} ミリ秒`), card('はじめの設定と比べた回数', `${perSecond / 60} 倍`));
		}
		choices(part(f, 'ticks'), rates.map((r) => `1 秒に ${r} 回`), (i) => { rate = rates[i]; render(); });
		range.addEventListener('input', render);
	}

	// 6. 動かす場所
	{
		const f = fig('fig-target');
		const features = ['形と色を描く', '太陽のような光の影', 'メニューなどのゲーム画面', '火花や煙などの粒', '細かい照明と画面の効果', '人物の動き', '絵の付いた自動の試し遊び'];
		const unchecked = 'part:作りましたが、本物の機械ではまだ確かめていません';
		const targets = [
			['Windows', ['ok', 'ok', 'ok', 'ok', 'ok', 'ok', 'ok']],
			['Android', ['ok', 'ok', unchecked, unchecked, 'no:Windows 用の効果の移し替えが、まだ終わっていません', 'no:決まった姿勢のまま表示します', 'no:Windows で行います']],
			['ブラウザー', ['ok', 'ok', unchecked, unchecked, 'no:Windows 用の効果の移し替えが、まだ終わっていません', 'no:決まった姿勢のまま表示します', 'no:Windows で行います']]
		];
		choices(part(f, 'targets'), targets.map((t) => t[0]), (i) => {
			part(f, 'result').replaceChildren(...features.map((name, j) => {
				const [state, why] = targets[i][1][j].split(':');
				return el('div', { class: `result ${{ ok: 'is-good', no: 'is-bad' }[state] ?? ''}` }, el('span', {}, name), el('b', {}, { ok: '○ できる', part: '△ 確認中', no: '× まだ' }[state]), el('span', {}, why ?? ''));
			}));
		}, 1);
	}

	// 7. いまの立ち位置
	statusMap(fig('fig-map'), [
		['done', '場面と C# の編集', 'デスクトップ版と、ブラウザー版の Studio でできます。'],
		['done', 'AI からの操作', '読む、直す、組み立てる、試すの道具を、MCP で渡します。'],
		['done', 'Windows・Android・ブラウザーへの組み立て', '同じプロジェクトから作れます。Windows 用は、Windows で組み立てます。'],
		['done', '演出の時間割', '扉やカメラをタイムラインへ落とし、行の ◇ で動きのキーを打てます。Windows 版の Studio で使います。'],
		['done', '流れる水', '門を開けると流れ、低い所にたまり、物を浮かせて運びます。Windows のゲームで使えます。'],
		['part', 'ブラウザーの中での実行', 'Windows で束を作ったゲームは動かせます。ブラウザーだけで最初から作ることは、まだできません。'],
		['part', 'Windows 版の配布', '試しの版を配っています。使うには .NET 10 SDK と、エンジンのソースも要ります。'],
		['part', 'Android とブラウザーの絵', '形、色、影は出ます。ゲーム画面と粒は作りましたが、本物の機械ではまだ確かめていません。細かい照明と、人物の動きはこれからです。'],
		['part', 'macOS と Linux での編集', 'デスクトップ版の対象です。3D 編集と、絵の付いた試し遊びは Windows だけです。'],
		['untested', '速さの比較', 'ほかのエンジンと条件をそろえた測定は、まだ公開していません。'],
		['no', 'iPhone と家庭用ゲーム機', '出力先に入っていません。']
	], { done: 'できる', part: '一部できる', untested: '未測定', no: '対応していない' });
})();
