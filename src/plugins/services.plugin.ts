import type { PageData } from '#lib/core/types/page.js';
import type { ServiceMetadata } from '#lib/services/types/service.js';
import { get, type GetPageData, list } from '#plugins/markdown.plugin.js';

export const listServices = async (): Promise<PageData<ServiceMetadata>[]> => {
	const results = await list<ServiceMetadata>({
		path: 'services'
	});

	return results.sort(
		({ metadata: { order: orderA } }, { metadata: { order: orderB } }) =>
			parseInt(orderA ?? '0') - parseInt(orderB ?? '0')
	);
};

export const getService = ({
	slug
}: Pick<GetPageData, 'slug'>): Promise<PageData<ServiceMetadata>> =>
	get<ServiceMetadata>({ slug, path: 'services' });
