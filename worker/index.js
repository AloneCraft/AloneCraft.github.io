// alonecraft.com の Worker。静的アセット(dist/)を配る。
//
// Cloudflare の静的アセットは、Range 要求(部分取得)に応えず、206 ではなく 200 で全体を返す。
// Moon のデモは、データ(/Moon/MoonPacks/*.otp)を Range で少しずつ取るので、この道すじだけ、
// wrangler.jsonc の assets.run_worker_first でこの Worker を通し、ここで 206 を返す。
// それ以外の道すじは、この Worker を通らず、静的アセットがそのまま応える。

const RANGE = /^bytes=(\d*)-(\d*)$/;

export default {
	async fetch(request, env) {
		const method = request.method;
		const range = request.headers.get('Range');

		// Range が無い、または GET と HEAD 以外: アセットへそのまま渡す。Range に応えられることだけ知らせる。
		if (!range || (method !== 'GET' && method !== 'HEAD')) {
			const res = await env.ASSETS.fetch(request);
			if (res.status !== 200) return res;
			const headers = new Headers(res.headers);
			headers.set('Accept-Ranges', 'bytes');
			return new Response(res.body, { status: res.status, headers });
		}

		// 複数の範囲や、読み取れない形は、全体を返す(Range は無視してよい、という HTTP の決まり)。
		const m = RANGE.exec(range.trim());
		if (!m || (m[1] === '' && m[2] === '')) return env.ASSETS.fetch(request);

		// アセットは Range を無視して全体を返すので、全体を取って、範囲だけ切り出す(データは 1 つ約 3 MB)。
		const plain = new Headers(request.headers);
		plain.delete('Range');
		const res = await env.ASSETS.fetch(new Request(request.url, { method: 'GET', headers: plain }));
		if (res.status !== 200) return res;
		const body = await res.arrayBuffer();
		const size = body.byteLength;

		let start;
		let end;
		if (m[1] === '') {
			// bytes=-N: 最後の N バイト
			start = Math.max(0, size - parseInt(m[2], 10));
			end = size - 1;
		} else {
			start = parseInt(m[1], 10);
			end = m[2] === '' ? size - 1 : Math.min(parseInt(m[2], 10), size - 1);
		}
		if (start >= size || start > end) {
			return new Response(null, { status: 416, headers: { 'Content-Range': `bytes */${size}` } });
		}

		const headers = new Headers(res.headers);
		headers.set('Accept-Ranges', 'bytes');
		headers.set('Content-Range', `bytes ${start}-${end}/${size}`);
		headers.set('Content-Length', String(end - start + 1));
		return new Response(method === 'HEAD' ? null : body.slice(start, end + 1), { status: 206, headers });
	},
};
