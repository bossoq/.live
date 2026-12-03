<script lang="ts">
  import type { Snippet } from 'svelte'

  let {
    href = '#',
    icon = '',
    children
  }: { href?: string; icon?: string; children?: Snippet } = $props()
</script>

<a
  {href}
  class="mx-0 my-2 flex items-center justify-center gap-2 rounded-sm border-2 border-slate-700 px-4 py-2 text-slate-800 transition ease-in-out hover:bg-slate-200 sm:mx-4 sm:my-0 dark:border-slate-200 dark:text-slate-400 dark:hover:bg-slate-800"
>
  {#if icon}<span>{icon}</span>{/if}
  {@render children?.()}
</a>
