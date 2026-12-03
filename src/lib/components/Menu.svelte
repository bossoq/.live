<script lang="ts">
  import { ui } from '#lib/state.svelte.js'

  interface Item {
    name: string
    url: string
  }

  let { items = [] }: { items?: Item[] } = $props()
</script>

<div
  class="fixed bottom-4 z-10 flex w-full flex-row justify-center p-2 text-xs text-emerald-800 sm:text-base dark:text-emerald-200"
>
  {#each items as { name, url } (url)}
    <a href={url} class="mr-2 p-2 select-none" target="_blank" rel="noreferrer">{name}</a>
  {/each}
  <button
    type="button"
    aria-label="About this site"
    class="my-1 h-6 w-6 cursor-pointer rounded-full bg-sky-800 text-center leading-none text-white sm:h-8 sm:w-8 dark:bg-sky-200 dark:text-black"
    onclick={() => (ui.modalOpen = !ui.modalOpen)}
  >
    ?
  </button>
</div>
