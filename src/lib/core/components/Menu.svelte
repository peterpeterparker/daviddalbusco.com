<script lang="ts">
	import { fly } from 'svelte/transition';
	import IconOpen from '#lib/core/icons/IconOpen.svelte';
	import { track } from '#lib/core/services/analytics.services.js';

	interface Props {
		open: boolean;
		onclose: () => void;
	}

	let { open, onclose }: Props = $props();

	const navigate = () => {
		onclose();
	};

	const navigateAndTrackEvent = () => {
		track({ name: 'contact-menu' });
		navigate();
	};
</script>

<div class:open class="menu" onscroll={($event) => $event.stopPropagation()}>
	{#if open}
		<div class="container">
			<a href="/" data-sveltekit-reload onclick={navigate}
				><h2 in:fly={{ y: 100, duration: 500 }}>Home</h2></a
			>

			<a href="/#portfolio" onclick={navigate} rel="external"
				><h2 in:fly={{ y: 100, duration: 500 }}>Portfolio</h2></a
			>

			<a href="/services" onclick={navigate}><h2 in:fly={{ y: 100, duration: 500 }}>Services</h2></a
			>

			<a href="/#projects" onclick={navigate} rel="external"
				><h2 in:fly={{ y: 100, duration: 500 }}>Side Projects</h2></a
			>

			<a href="/#about" onclick={navigate} rel="external"
				><h2 in:fly={{ y: 100, duration: 500 }}>About</h2></a
			>

			<a href="/#talks" onclick={navigate} rel="external"
				><h2 in:fly={{ y: 100, duration: 500 }}>Talks</h2></a
			>

			<a
				href="https://newsletter.daviddalbusco.ch/subscription/form"
				target="_blank"
				onclick={navigate}
				rel="external noopener noreferrer"
				><h2 in:fly={{ y: 100, duration: 500 }}>Newsletter<IconOpen size="2.5rem" /></h2></a
			>

			<a href="/blog" onclick={navigate}><h2 in:fly={{ y: 100, duration: 500 }}>Blog</h2></a>

			<a href="/trails" onclick={navigate}><h2 in:fly={{ y: 100, duration: 500 }}>Trails</h2></a>

			<a href="/#contact" onclick={navigateAndTrackEvent} rel="external"
				><h2 in:fly={{ y: 100, duration: 500 }}>Contact</h2></a
			>
		</div>
	{/if}
</div>

<style lang="scss">
	.menu {
		pointer-events: none;
		visibility: hidden;
		opacity: 0;

		transition: opacity 0.15s ease-in;

		position: fixed;
		top: 0;
		left: 0;
		right: 0;
		bottom: 0;

		background: #fafafa;
		color: black;

		z-index: 2;

		overflow-y: auto;

		&.open {
			pointer-events: all;
			visibility: visible;
			opacity: 1;
		}

		padding: 5.45rem 2.45em;

		@media screen and (max-width: 576px) {
			a :global(svg) {
				display: none;
			}
		}
	}

	a {
		text-decoration: none;
	}

	.container {
		max-width: 1078px;
		margin: 0 auto;
	}
</style>
