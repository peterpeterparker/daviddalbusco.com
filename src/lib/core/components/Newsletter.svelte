<script lang="ts">
	import Section from '#lib/core/components/Section.svelte';
	import Link from '#lib/core/components/Link.svelte';
</script>

<Section background="var(--color-tertiary)" color="var(--color-tertiary-contrast)">
	<h2 id="newsletter">Newsletter</h2>

	<p>
		Get an email whenever I publish a new blog post, plus updates on the side projects I'm building
		for fun.
	</p>

	<Link href="https://newsletter.daviddalbusco.ch/subscription/form" external>Sign up</Link>
</Section>
