<script lang="ts">
	import type { PageData as ServerPageData } from './$types';
	import Seo from '#lib/core/components/Seo.svelte';
	import Breadcrumb from '#lib/core/components/Breadcrumb.svelte';
	import Section from '#lib/core/components/Section.svelte';
	import ContactBtn from '#lib/core/components/ContactBtn.svelte';
	import type { PageData } from '#lib/core/types/page.js';
	import type { ServiceMetadata } from '#lib/services/types/service.js';
	import { SERVICES_URL } from '#lib/services/constants.js';
	import { serviceToLinkedData } from '#lib/services/linked-data.js';
	import '../../../theme/_slug.scss';

	interface Props {
		data: ServerPageData;
	}

	let { data }: Props = $props();

	let service = $derived<PageData<ServiceMetadata>>(data.service);

	let slug = $derived(service.slug.name);
	let content = $derived(service.content);
	let metadata = $derived(service.metadata);

	let noRobots = $derived(metadata.robots === 'disallow');
	let { title, description, name } = $derived(metadata);

	let canonical = $derived(`${SERVICES_URL}/${slug}`);

	let linkedData = $derived(serviceToLinkedData({ ...metadata, canonical }));
</script>

<svelte:head>
	<Seo {title} {description} {noRobots} url={canonical} {linkedData} />

	<style lang="scss">
		@use '../../../theme/_page.scss';

		@include page.light;
	</style>
</svelte:head>

<Breadcrumb route={{ title: 'Services', path: '/services' }} page={{ title: name }} />

<Section>
	{@html content}

	<p class="contact">
		<ContactBtn eventName="contact-services">Get in touch</ContactBtn>
	</p>
</Section>

<style lang="scss">
	.contact {
		min-height: 4rem;
	}
</style>
