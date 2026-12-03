import type { PageDataWithoutContent } from '#lib/core/types/page.js';
import type { ServiceMetadata } from '#lib/services/types/service.js';
import { listServices } from '#plugins/services.plugin.js';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async (): Promise<{
	services: PageDataWithoutContent<ServiceMetadata>[];
}> => {
	const services = await listServices();
	return { services: services.map(({ metadata, slug }) => ({ metadata, slug })) };
};
