<script lang="ts">
  interface Props {
    title: string
    description: string
    url: string
    imageUrl?: string
    gtagId?: string
  }

  let { title, description, url, imageUrl, gtagId }: Props = $props()

  // Script tag contents are not templated by Svelte, so build the gtag bootstrap as a string.
  const gtagInit = $derived(
    gtagId
      ? `<script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config',${JSON.stringify(gtagId)});<` +
          '/script>'
      : ''
  )
</script>

<svelte:head>
  <title>{title}</title>

  <meta name="title" content={title} />
  <meta name="description" content={description} />
  <meta property="og:url" content={url} />
  <meta property="og:type" content="website" />
  <meta property="og:title" content={title} />
  <meta property="og:description" content={description} />
  <meta name="twitter:title" content={title} />
  <meta name="twitter:card" content="summary_large_image" />

  {#if imageUrl}
    <meta property="og:image" content={imageUrl} />
    <meta name="twitter:image" content={imageUrl} />
  {/if}

  {#if gtagId}
    <!-- Global site tag (gtag.js) - Google Analytics -->
    <script async src="https://www.googletagmanager.com/gtag/js?id={gtagId}"></script>
    <!-- eslint-disable-next-line svelte/no-at-html-tags -- static, JSON-escaped analytics ID -->
    {@html gtagInit}
  {/if}
</svelte:head>
