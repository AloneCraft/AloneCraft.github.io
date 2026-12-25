// 「しくみを見る」ページの図が使う、Omni の縮める式。技術仕様の「放射対数写像の定義」と同じ。
(function (root) {
	"use strict";
	/** 目からの距離 d(m)を、縮めた距離にする。 */
	const F = (d, m = 1) => Math.log2(1 + d * m);
	/** 目から見た位置 [横, 上, 奥] を縮める。向きは変えない。 */
	const shrink = (p, m = 1) => {
		const d = Math.hypot(...p);
		return d === 0 ? [0, 0, 0] : p.map((x) => (x / d) * F(d, m));
	};
	const minus = (a, b) => a.map((x, i) => x - b[i]);
	/** 画面に映る場所。奥行きで割る。 */
	const project = ([x, y, z]) => [x / z, y / z];
	/** 物が奥行きの向きに、何分の 1 に薄くなるか。 */
	const thinness = (d, m = 1) => (Math.log(1 + d * m) * (1 + d * m)) / (d * m);

	/**
	 * 正面 d(m)先の、見かけの半径 angle(ラジアン)の球を、中心から theta の向きに見る。
	 * front と back は、球の手前と奥までの、縮める前の距離。
	 */
	function sphereAt(d, angle, theta) {
		const r = d * Math.sin(angle), middle = d * Math.cos(theta), half = Math.sqrt(Math.max(0, r * r - (d * Math.sin(theta)) ** 2));
		// 引き算で桁を失わないように、手前は「(d² − r²) ÷ 奥」で求める。
		const back = middle + half;
		return { front: (d * d - r * r) / back, back };
	}
	/** 縮めた形の、面の向き。u は目からの向き、n は元の面の向き、d は目からの距離。 */
	function shrunkNormal(n, u, d, m = 1) {
		const along = n[0] * u[0] + n[1] * u[1] + n[2] * u[2], k = thinness(d, m);
		// 目に沿う成分だけを k 倍にする(写像の微分の逆転置と同じ向き)。
		const v = n.map((x, i) => x + (k - 1) * along * u[i]), size = Math.hypot(...v);
		return v.map((x) => x / size);
	}
	root.OmniLesson = { F, shrink, minus, project, thinness, sphereAt, shrunkNormal };
})(globalThis);
