<script lang="ts">
	import type { PageData as ServerPageData } from './$types';
	import Seo from '#lib/core/components/Seo.svelte';
	import Breadcrumb from '#lib/core/components/Breadcrumb.svelte';
	import Section from '#lib/core/components/Section.svelte';
	import ContactBtn from '#lib/core/components/ContactBtn.svelte';
	import Card from '#lib/core/components/Card.svelte';
	import type { PageDataWithoutContent } from '#lib/core/types/page.js';
	import type { ServiceMetadata } from '#lib/services/types/service.js';
	import { SERVICES_DESCRIPTION, SERVICES_TITLE, SERVICES_URL } from '#lib/services/constants.js';
	import { SERVICES_LINKED_DATA } from '#lib/services/linked-data.js';

	interface Props {
		data: ServerPageData;
	}

	let { data }: Props = $props();
	let services = $derived<PageDataWithoutContent<ServiceMetadata>[]>(data.services);
</script>

<svelte:head>
	<Seo
		title={SERVICES_TITLE}
		description={SERVICES_DESCRIPTION}
		url={SERVICES_URL}
		linkedData={SERVICES_LINKED_DATA}
	/>

	<style lang="scss">
		@use '../../theme/_page.scss';

		@include page.light;
	</style>
</svelte:head>

<Breadcrumb route={{ title: 'Services', path: '/services' }} />

<Section>
	<h2>Services</h2>

	<p class="intro">
		Whether it's building something new, reviewing what you or your AI agent built, or giving an
		outside perspective, here's how I can help.
	</p>

	<div class="grid">
		{#each services as { metadata: { name, description, icon, background }, slug } (slug.name)}
			<Card {background} image={icon} path="services" {slug}>
				<h3>{name}</h3>
				<p>{description}</p>
			</Card>
		{/each}
	</div>

	<p class="contact">
		<ContactBtn eventName="contact-services">Get in touch</ContactBtn>
	</p>
</Section>

<style lang="scss">
	@use '../../theme/_grid';

	.intro {
		margin: 0 0 3.25em;

		@media screen and (max-width: 960px) {
			display: none;
		}
	}

	.grid {
		@include grid.panel;

		margin: 0 0 2.5rem;
	}

	.contact {
		min-height: 4rem;
	}
</style>
