<script lang="ts">
  import { toggleTheme, ui } from '#lib/state.svelte.js'

  let { themeIcons }: { themeIcons: [string, string] } = $props()
</script>

<div class="fixed top-0 right-0 z-10 p-2 text-xs text-white sm:text-base dark:text-black">
  <button
    type="button"
    onclick={toggleTheme}
    class="cursor-pointer rounded-sm bg-sky-800 p-2 select-none dark:bg-sky-200"
  >
    {ui.darkTheme ? themeIcons[0] : themeIcons[1]}
  </button>
</div>
