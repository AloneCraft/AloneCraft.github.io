// 「縮めても、同じに見えるのはなぜか」のページの図。式は shrink.js。
(() => {
	"use strict";
	const { part } = window.GuideKit;
	const { T, svg, state, distance } = window.LessonKit;
	const { F, shrink, minus, project, thinness, sphereAt, shrunkNormal } = window.OmniLesson;
	const RAD = Math.PI / 180;
	const figure = (id) => document.getElementById(id);
	const line = (points) => `M${points.map((p) => p.map((v) => v.toFixed(2)).join(" ")).join("L")}`;

	// 1. 目を中心に縮める。立体の絵は、サイトにある図(radial-world-explorer)を絵だけにして使う。
	{
		const fig = figure("fig-eye");
		const range = part(fig, "range"), follow = part(fig, "follow"), keep = part(fig, "keep"), solid = part(fig, "solid");
		const EYE = 1.6, W = 340, H = 230, PH = 250;
		const circle = Array.from({ length: 48 }, (_, i) => [Math.cos(i * Math.PI / 24), Math.sin(i * Math.PI / 24)]);
		// 立体の絵と同じ場所と大きさ。[名前, 向き(度), 距離, 幅, 色, 輪郭(横、上。m)]
		const things = [
			[T("球", "Sphere"), -25, 120000, 100000, "rgb(237,209,115)", circle.map(([x, y]) => [x * 50000, 50000 + y * 50000])],
			[T("山", "Mountain"), 15, 6000, 7000, "rgb(140,110,82)", [[-3500, 0], [3500, 0], [20, 2500], [-20, 2500]]],
			[T("塔", "Tower"), -13, 400, 40, "rgb(158,168,184)", [[-20, 0], [20, 0], [20, 160], [-20, 160]]],
			[T("家", "House"), -3, 60, 12, "rgb(209,77,61)", [[-6, 0], [6, 0], [6, 7], [0, 11], [-6, 7]]],
			[T("木", "Tree"), 9, 15, 4.4, "rgb(41,140,66)", [[-0.25, 0], [0.25, 0], [0.25, 1.5], [2.2, 1.5], [0, 6.5], [-2.2, 1.5], [-0.25, 1.5]]],
			[T("人", "Person"), 19, 4, 0.46, "rgb(64,120,217)", [[-0.23, 0], [0.23, 0], [0.23, 1.7], [-0.23, 1.7]]],
		].map(([name, yaw, d, width, color, outline]) => {
			const x0 = Math.sin(yaw * RAD) * d, z = Math.cos(yaw * RAD) * d;
			// 縮めた辺は曲がるので、細かく分ける。
			const points = outline.flatMap(([x, y], i) => { const [u, v] = outline[(i + 1) % outline.length]; return Array.from({ length: 8 }, (_, k) => [x0 + x + (u - x) * k / 8, y + (v - y) * k / 8, z]); });
			const foot = Array.from({ length: 33 }, (_, k) => [x0 + width * (k / 32 - 0.5), 0, z]);
			return { name, color, points, foot };
		});
		let recenter = false;
		const K = W / 1.5;
		const screen = (p) => { const [x, y] = project(p); return [W / 2 + x * K, H * 0.72 - y * K]; };
		const send = () => solid.contentWindow?.postMessage({ type: "omni-eye-view", eyeX: Number(range.value) / 10, recenter, lang: document.documentElement.lang }, "*");
		const render = () => {
			const move = Number(range.value) / 10, eye = [move, EYE, 0];
			part(fig, "value").textContent = move === 0 ? T("まん中", "Center") : T(`${move < 0 ? "左" : "右"}へ ${Math.abs(move).toFixed(1)} m`, `${Math.abs(move).toFixed(1)} m ${move < 0 ? "left" : "right"}`);
			follow.setAttribute("aria-pressed", String(recenter));
			keep.setAttribute("aria-pressed", String(!recenter));
			const from = recenter ? eye : [0, EYE, 0], inside = shrink(minus(eye, from));
			let gap = 0;
			const drawn = things.map((t) => {
				const real = t.points.map((p) => screen(minus(p, eye)));
				const seen = t.points.map((p) => screen(minus(shrink(minus(p, from)), inside)));
				real.forEach((p, i) => { gap = Math.max(gap, Math.hypot(p[0] - seen[i][0], p[1] - seen[i][1])); });
				return { ...t, real, seen, foot: t.foot.map((p) => shrink(minus(p, from))) };
			});
			part(fig, "picture").replaceChildren(svg(W, H, T("目から見た絵", "What the eye sees"),
				["rect", { x: 0, y: H * 0.72, width: W, height: H * 0.28, class: "ground" }],
				...drawn.map(({ color, seen }) => ["path", { d: `${line(seen)}Z`, fill: color, class: "edge" }]),
				...drawn.map(({ real }) => ["path", { d: `${line(real)}Z`, class: "truth" }])));
			const S = 12.6, spot = ([x, , z]) => [W / 2 + x * S, PH - 24 - z * S], at = spot(inside);
			part(fig, "map").replaceChildren(svg(W, PH, T("縮めた世界を真上から見た図", "The compressed world from above"),
				...drawn.flatMap(({ name, color, foot }) => {
					const points = foot.map(spot), mid = points[16], end = points[32];
					return [["line", { x1: at[0], y1: at[1], x2: mid[0], y2: mid[1], class: "l-line" }], ["path", { d: line(points), class: "bar-line", stroke: color }],
						["text", { x: end[0] + 8, y: end[1] + 5 }, name]];
				}),
				["circle", { cx: at[0], cy: at[1], r: 7, class: "f-accent" }], ["text", { x: at[0] + 12, y: at[1] + 14 }, T("目", "Eye")]));
			if (gap < 0.01) state(fig, move === 0 ? null : true, move === 0 ? T("正しい絵と同じです。目を動かしてください。", "Same as the correct picture. Now move the eye.") : T("目を動かしても、正しい絵と同じです。", "The eye moved, and the picture is still correct."));
			else state(fig, false, T("絵がずれました。遠くの山まで横へ動いています。", "The picture is off. Even the distant mountain slid sideways."));
			send();
		};
		window.addEventListener("message", (e) => { if (e.source === solid.contentWindow && e.data?.type === "omni-eye-view-ready") send(); });
		solid.addEventListener("load", send);
		range.addEventListener("input", render);
		keep.addEventListener("click", () => { recenter = false; render(); });
		follow.addEventListener("click", () => { recenter = true; render(); });
		render();
	}

	// 2. 凹んだ皿
	{
		const fig = figure("fig-dish");
		const range = part(fig, "range"), size = part(fig, "size"), lamp = part(fig, "lamp"), shell = part(fig, "shell");
		const W = 340, H = 210;
		let turn = 38;
		const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
		/** 横から見た輪郭。scale は、距離を図の長さにする関数。 */
		const side = (d, a, scale) => {
			const ring = (key) => Array.from({ length: 81 }, (_, i) => { const t = a * Math.sin((i / 40 - 1) * Math.PI / 2), p = scale(sphereAt(d, a, t)[key]); return [p * Math.cos(t), p * Math.sin(t)]; });
			return { front: ring("front"), back: ring("back") };
		};
		const drawSide = (host, label, { front, back }, depth = 1) => {
			const all = [...front, ...back], reach = Math.max(...all.map((p) => p[0])), tall = Math.max(...all.map((p) => p[1]));
			const k = Math.min((W - 40) / reach, (H - 24) / 2 / tall) * depth, spot = ([z, y]) => [18 + z * k, H / 2 - y * k];
			const rays = [front[0], front[40], front[80]].map((p) => { const [x, y] = spot(p); return ["line", { x1: 18, y1: H / 2, x2: x, y2: y, class: "l-line" }]; });
			host.replaceChildren(svg(W, H, label, ...rays, ["path", { d: line(back.map(spot)), class: "l-back" }], ["path", { d: line(front.map(spot)), class: "l-front" }],
				["circle", { cx: 18, cy: H / 2, r: 7, class: "f-accent" }], ["text", { x: 10, y: H / 2 + 26 }, T("目", "Eye")]));
		};
		/** 縮めた球の立体の絵。奥の面から順に塗る。 */
		const drawShell = (d, a) => {
			const ctx = shell.getContext("2d"), RINGS = 18, PARTS = 48;
			const mid = F(sphereAt(d, a, 0).front);
			const c = Math.cos(turn * RAD), s = Math.sin(turn * RAD);
			const point = (key, i, j) => {
				const t = a * Math.sin(i / RINGS * Math.PI / 2), q = j / PARTS * 2 * Math.PI, p = F(sphereAt(d, a, t)[key]);
				const x = p * Math.sin(t) * Math.cos(q), y = p * Math.sin(t) * Math.sin(q), z = p * Math.cos(t) - mid;
				return [x * c + z * s, y, z * c - x * s];
			};
			const faces = [];
			let reach = 0;
			for (const key of ["front", "back"]) {
				const grid = Array.from({ length: RINGS + 1 }, (_, i) => Array.from({ length: PARTS + 1 }, (_, j) => point(key, i, j)));
				for (const p of grid.flat()) reach = Math.max(reach, Math.hypot(...p));
				for (let i = 0; i < RINGS; i++) for (let j = 0; j < PARTS; j++) {
					const p = [grid[i][j], grid[i + 1][j], grid[i + 1][j + 1], grid[i][j + 1]];
					const u = minus(p[2], p[0]), v = minus(p[3], p[1]);
					const n = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]], len = Math.hypot(...n) || 1;
					// 表と裏のどちらから見ても暗くならないように、こちらを向く面として明るさを決める。
					const flip = n[2] > 0 ? -1 : 1, light = Math.max(0, flip * dot(n, [0.5, 0.45, -0.74]) / len), b = 0.35 + 0.65 * light;
					faces.push({ z: p[0][2] + p[1][2] + p[2][2] + p[3][2], p, color: (key === "front" ? [70, 160, 215] : [178, 186, 196]).map((x) => Math.round(x * b)) });
				}
			}
			faces.sort((x, y) => y.z - x.z);
			const k = shell.height * 0.48 / reach;   // どの向きに回しても、枠からはみ出さない大きさ
			ctx.clearRect(0, 0, shell.width, shell.height);
			for (const { p, color } of faces) {
				ctx.beginPath();
				p.forEach(([x, y], i) => ctx[i ? "lineTo" : "moveTo"](shell.width / 2 + x * k, shell.height / 2 - y * k));
				ctx.closePath();
				ctx.fillStyle = ctx.strokeStyle = `rgb(${color})`;
				ctx.fill(); ctx.stroke();
			}
		};
		/** 目から見た球に光を当てる。shrunk なら、縮めた形の面の向きを使う。 */
		const paint = (canvas, d, a, light, shrunk) => {
			const ctx = canvas.getContext("2d"), n = canvas.width, image = ctx.createImageData(n, n), R = n * 0.47, r = d * Math.sin(a);
			for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) {
				const x = (i + 0.5 - n / 2) / R, y = (n / 2 - j - 0.5) / R, far = Math.hypot(x, y);
				if (far >= 1) continue;
				const t = Math.atan(far * Math.tan(a)), st = far ? Math.sin(t) / far : 0, u = [x * st, y * st, Math.cos(t)];
				const p = sphereAt(d, a, t).front, real = [p * u[0] / r, p * u[1] / r, (p * u[2] - d) / r];
				const bright = 0.1 + 0.9 * Math.max(0, dot(shrunk ? shrunkNormal(real, u, p) : real, light));
				const k = (j * n + i) * 4;
				[214, 222, 232].forEach((c, q) => { image.data[k + q] = c * Math.sqrt(bright); });
				image.data[k + 3] = 255 * Math.min(1, (1 - far) * R);
			}
			ctx.putImageData(image, 0, 0);
		};
		const render = () => {
			const d = 10 ** (Number(range.value) / 10), a = Number(size.value) / 2 * RAD, angle = Number(lamp.value);
			const up = 0.25, flat = Math.sqrt(1 - up * up), light = [Math.sin(angle * RAD) * flat, up, -Math.cos(angle * RAD) * flat];
			part(fig, "value").textContent = distance(d);
			part(fig, "sizeValue").textContent = T(`${size.value} 度`, `${size.value}°`);
			part(fig, "lampValue").textContent = angle === 0 ? T("正面", "Front") : T(`${angle < 0 ? "左" : "右"}から ${Math.abs(angle)} 度`, `${Math.abs(angle)}° ${angle < 0 ? "left" : "right"}`);
			drawSide(part(fig, "before"), T("元の球を横から見た図", "The original sphere from the side"), side(d, a, (x) => x));
			// 縮めた後の距離が遠いほど、目から遠くに描く。近い球も見えるように、下駄をはかせる。
			const depth = 0.3 + 0.7 * (F(d) / F(10 ** (Number(range.max) / 10)));
			drawSide(part(fig, "after"), T("縮めた球を横から見た図", "The compressed sphere from the side"), side(d, a, (x) => F(x)), depth);
			drawShell(d, a);
			paint(part(fig, "wrong"), d, a, light, true);
			paint(part(fig, "right"), d, a, light, false);
			const center = F(sphereAt(d, a, 0).front), edge = F(sphereAt(d, a, a).front) * Math.cos(a), bend = (center - edge) / (edge * Math.tan(a));
			state(fig, null, thinness(d) < 1.05 ? T("近いので、元の球とほとんど同じ形です。", "Near, so almost the original sphere.") : bend < -0.08 ? T("まだ、ふくらんでいます。", "Still bulging toward the eye.") : bend <= 0.08 ? T("ほぼ平らです。", "Almost flat.") : T("凹んだ皿です。中央が、ふちより奥にあります。", "A hollow dish. The center lies farther away than the rim."));
			part(fig, "detail").textContent = T(`縮めた世界での奥行きは、中央が ${distance(center)}、ふちが ${distance(edge)} です。${thinness(d) < 1.05 ? '' : `球の中心の近くでは、奥行きの向きに約 ${thinness(d).toFixed(1)} 分の 1 に縮んでいます。`}`, `In the compressed world, the center is at depth ${distance(center)} and the rim at ${distance(edge)}. ${thinness(d) < 1.05 ? '' : `Near the middle, depth is squeezed to about 1/${thinness(d).toFixed(1)}.`}`);
		};
		let from = null;
		shell.addEventListener("pointerdown", (e) => { from = e.clientX; shell.setPointerCapture(e.pointerId); });
		shell.addEventListener("pointermove", (e) => { if (from === null) return; turn += (e.clientX - from) * 0.5; from = e.clientX; render(); });
		for (const name of ["pointerup", "pointercancel"]) shell.addEventListener(name, () => { from = null; });
		for (const input of [range, size, lamp]) input.addEventListener("input", render);
		render();
	}
})();
