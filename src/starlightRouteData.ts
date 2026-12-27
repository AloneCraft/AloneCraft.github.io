import { defineRouteMiddleware, type StarlightRouteData } from '@astrojs/starlight/route-data';

type Entry = StarlightRouteData['sidebar'][number];

const hrefs = (entry: Entry): string[] => (entry.type === 'link' ? [entry.href] : entry.entries.flatMap(hrefs));

export const onRequest = defineRouteMiddleware(({ locals }) => {
	const route = locals.starlightRoute;
	if (route.locale === 'ja') route.siteTitleHref = '/';

	// 左の目次を、ほかの製品の文書と同じ順と名前にする(scripts/docs_menu.py にそろえる)。
	const ja = route.locale !== 'en';
	const root = ja ? '/Omni/' : '/en/omni/';
	const link = (icon: string, label: string, href: string): Entry => ({ type: 'link', label, href, isCurrent: false, badge: undefined, attrs: { 'data-ac-icon': icon } });
	const inside = route.sidebar.flatMap((entry) => (entry.type === 'group' ? entry.entries : [entry]));
	const api = inside.find((entry) => entry.type === 'group' && hrefs(entry).every((href) => href.includes('/omni/docs/api/')));
	route.sidebar = [
		link('home', ja ? '概要' : 'Overview', root),
		link('picture', ja ? '図で分かる' : 'In pictures', `${root}guide/`),
		link('gear', ja ? 'しくみを見る' : 'How it works', `${root}how/`),
		// 目次の 4・5 番目の印は、omni-docs.css が並びの順で付ける。
		{ type: 'group', label: ja ? '使い方' : 'Guides', entries: inside.filter((entry) => entry !== api), collapsed: false, badge: undefined },
		...(api?.type === 'group' ? [{ ...api, collapsed: true }] : []),
		link('history', ja ? '開発の経緯' : 'Story', `${root}story/`),
		link('download', ja ? '最新版をダウンロード' : 'Download', 'https://github.com/AloneCraft/Omni/releases/latest'),
		link('code', 'GitHub', 'https://github.com/AloneCraft/Omni'),
	];
});
