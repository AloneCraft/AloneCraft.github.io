// @ts-check
import { unified } from '@astrojs/markdown-remark';
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import rehypeKatex from 'rehype-katex';
import remarkMath from 'remark-math';
import omniDocsSidebar from './src/generated/omni-docs-sidebar.json' with { type: 'json' };
import omniOldRedirects from './src/generated/omni-old-redirects.json' with { type: 'json' };

// GitHub Pages で alonecraft.com のルートに公開する。
export default defineConfig({
	site: 'https://alonecraft.com',
	// 古い Omni の文書とリファレンスの URL は、新しい文書(/<言語>/omni/docs/)へ転送する。
	redirects: { '/ja/omni/': '/Omni/', '/TopPage/': '/', ...omniOldRedirects },
	// 数式($…$ と $…$)を KaTeX で組むため、remark/rehype の処理系を使う。
	markdown: { processor: unified({ remarkPlugins: [remarkMath], rehypePlugins: [rehypeKatex] }) },
	integrations: [
		starlight({
			title: 'AloneCraft',
			defaultLocale: 'ja',
			routeMiddleware: './src/starlightRouteData.ts',
			components: { Header: './src/components/DocsHeader.astro', SocialIcons: './src/components/DocsProductLinks.astro' },
			locales: {
				ja: { label: '日本語', lang: 'ja' },
				en: { label: 'English', lang: 'en' },
			},
			customCss: ['./src/styles/starlight.css', 'katex/dist/katex.min.css', './src/styles/omni-docs.css'],
			// 左の目次の幅の調整と、長い名前のツールチップ。ほかの製品の文書(scripts/docs_menu.py)と同じ物を使う。
			head: [
				{ tag: 'link', attrs: { rel: 'stylesheet', href: '/docs-tree.css' } },
				{ tag: 'script', attrs: { src: '/docs-tree.js' } },
			],
			sidebar: [{ label: 'Omni', translations: { en: 'Omni' }, items: omniDocsSidebar }],
		}),
	],
});
