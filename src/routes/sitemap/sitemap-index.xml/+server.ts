import { notEmptyString } from '#lib/core/utils/nullish.utils.js';
import { toSlugPath } from '#lib/core/utils/slug.utils.js';
import { listSlugs } from '#plugins/slug.plugin.js';

export const prerender = true;

const url = 'https://daviddalbusco.com/';

const staticPages: string[] = ['blog', 'portfolio', 'trails', 'services'];

export const GET = async (): Promise<Response> => {
	const headers: Record<string, string> = {
		'Cache-Control': 'max-age=3600',
		'Content-Type': 'application/xml'
	};

	return new Response(
		`<?xml version="1.0" encoding="UTF-8" ?>
    <urlset
      xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
      xmlns:news="http://www.google.com/schemas/sitemap-news/0.9"
      xmlns:xhtml="http://www.w3.org/1999/xhtml"
      xmlns:image="http://www.google.com/schemas/sitemap-image/1.1"
      xmlns:video="http://www.google.com/schemas/sitemap-video/1.1"
    >
      <url>
        <loc>${url}</loc>
        <changefreq>daily</changefreq>
        <priority>0.7</priority>
      </url>
      ${pages()
				.map(
					(path: string) => `<url>
        <loc>${url}${path}</loc>
        <changefreq>daily</changefreq>
        <priority>0.7</priority>
      </url>`
				)
				.join('')}
    </urlset>`,
		{ headers: headers }
	);
};

const pages = (): string[] => {
	const blog = listSlugs({ path: 'blog' });
	const portfolio = listSlugs({ path: 'portfolio' });
	const trails = listSlugs({ path: 'trails' });
	const trailYears = [...new Set(trails.map(({ group }) => group).filter(notEmptyString))];
	const services = listSlugs({ path: 'services' });

	return [
		...staticPages,
		...services.map(({ name: slug }) => `services/${slug}`),
		...blog.map(({ name: slug }) => `blog/${slug}`),
		...portfolio.map(({ name: slug }) => `portfolio/${slug}`),
		...trailYears.map((year) => `trails/${year}`),
		...trails.map((slug) => `trails/${toSlugPath(slug)}`)
	];
};
