// 左の目次の小さな手伝い。目次そのものは、公開の組み立てでページに書き込んである。
(() => {
	const menu = document.getElementById('ac-menu');
	if (!menu) return;
	// DocFX の検索と明暗の切り替えは、隠した上の帯から目次の上へ移す。部品ごと移すので、そのまま動く。
	const tools = document.getElementById('navpanel');
	if (tools) {
		tools.classList.remove('collapse', 'navbar-collapse');
		menu.querySelector('.ac-tools').append(tools);
	}
	// 今いるページの項目を、目次の中で見える所まで送る。ページ自体は動かさない。
	const current = menu.querySelector('[aria-current="page"]');
	if (current) menu.scrollTop = Math.max(0, current.offsetTop - menu.clientHeight / 2);
})();
