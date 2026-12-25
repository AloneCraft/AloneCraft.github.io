// 「しくみを見る」のページの一覧。並び順が、一覧と前後のリンクの順になる。
import type { Lang } from '../../i18n/ui';

export const slugs = ['same-picture', 'one-point', 'culling'] as const;
export type Slug = (typeof slugs)[number];

const titles: Record<Slug, Record<Lang, string>> = {
	'same-picture': { ja: '縮めても、同じに見えるのはなぜか', en: 'Why the picture stays the same after compression' },
	'one-point': { ja: '1 つの点が、画面に届くまで', en: 'One point on its way to the screen' },
	'culling': { ja: '見えない物を、安全に省く', en: 'Skipping what cannot be seen, safely' },
};

/** 全ページで同じになる枠の値。 */
export function frame(lang: Lang, slug?: Slug) {
	const base = lang === 'ja' ? '/Omni/' : '/en/omni/', list = `${base}how/`;
	const i = slug ? slugs.indexOf(slug) : -1;
	const link = (s?: Slug): [string, string] | undefined => (s ? [`${list}${s}/`, titles[s][lang]] : undefined);
	return {
		lang, product: 'Omni', productHref: base, updated: '2026-12-26',
		listHref: slug ? list : undefined, path: `omni/how/${slug ? `${slug}/` : ''}`,
		title: slug ? titles[slug][lang] : lang === 'ja' ? 'しくみを見る' : 'See how it works',
		prev: slug && link(slugs[i - 1]), next: slug && link(slugs[i + 1]),
	};
}
export const links = (lang: Lang) => slugs.map((s) => ({ slug: s, href: `${frame(lang).productHref}how/${s}/`, title: titles[s][lang] }));
