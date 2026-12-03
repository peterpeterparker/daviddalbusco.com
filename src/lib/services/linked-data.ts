import { AUTHOR_URL, SITE_URL } from '#lib/core/constants.js';
import { AUTHOR_LINKED_DATA } from '#lib/core/linked-data.js';
import { SERVICES_DESCRIPTION, SERVICES_TITLE, SERVICES_URL } from '#lib/services/constants.js';
import type { ServiceMetadata } from '#lib/services/types/service.js';
import type { CollectionPage, Service } from 'schema-dts';

export const SERVICES_LINKED_DATA: CollectionPage = {
	'@type': 'CollectionPage',
	'@id': SERVICES_URL,
	name: SERVICES_TITLE,
	description: SERVICES_DESCRIPTION,
	url: SERVICES_URL,
	isPartOf: {
		'@type': 'WebSite',
		'@id': SITE_URL
	},
	author: { '@id': AUTHOR_URL }
};

export const serviceToLinkedData = ({
	name,
	description,
	canonical
}: ServiceMetadata & { canonical: string }): Service => ({
	'@type': 'Service',
	'@id': canonical,
	name,
	serviceType: name,
	description,
	url: canonical,
	areaServed: { '@type': 'Country', name: 'Switzerland' },
	provider: AUTHOR_LINKED_DATA
});
