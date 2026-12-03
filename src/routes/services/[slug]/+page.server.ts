import type { PageData } from '#lib/core/types/page.js';
import { isEmptyString } from '#lib/core/utils/nullish.utils.js';
import type { ServiceMetadata } from '#lib/services/types/service.js';
import { getService } from '#plugins/services.plugin.js';
import { error } from '@sveltejs/kit';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({
	params: { slug }
}): Promise<{ service: PageData<ServiceMetadata> }> => {
	if (isEmptyString(slug)) {
		error(404, 'Not found');
	}

	const service = await getService({ slug });
	return { service };
};
