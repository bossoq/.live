<script lang="ts">
  import { fade } from 'svelte/transition'
  import { ui } from '#lib/state.svelte.js'

  const close = () => (ui.modalOpen = false)

  const changelog = [
    {
      version: 'v2.0.0',
      summary: 'Under the hood refresh 🛠️',
      items: [
        'Upgraded to SvelteKit 3, Svelte 5 and Tailwind CSS 4',
        'Theme choice is remembered',
        'Updated project list'
      ]
    },
    {
      version: 'v1.1.0',
      summary: 'More Info Added 🤟🏻',
      items: ['Add Past Projects']
    },
    {
      version: 'v1.0.0',
      summary: 'Initial Released ✌🏻',
      items: [
        'Responsive',
        'Toggleable Dark Mode',
        'Modal Supported',
        'Add links to resume and github'
      ]
    }
  ]
</script>

<svelte:window onkeydown={(e: KeyboardEvent) => e.key === 'Escape' && close()} />

<div
  class="fixed inset-0 z-20 flex items-end justify-center overflow-y-auto bg-gray-500/75 px-4 pt-4 pb-20 sm:items-center sm:p-0"
  role="presentation"
  onclick={(e) => e.target === e.currentTarget && close()}
  transition:fade
>
  <div
    class="relative w-full overflow-hidden rounded-lg bg-white text-left shadow-xl sm:my-8 sm:max-w-lg dark:bg-slate-800"
    role="dialog"
    aria-modal="true"
    aria-labelledby="modal-title"
  >
    <button
      type="button"
      aria-label="Close"
      class="absolute top-0 right-0 mx-3 my-2 cursor-pointer text-black sm:mx-4 sm:my-3 dark:text-white"
      onclick={close}
    >
      x
    </button>
    <div class="px-4 pt-2 pb-4 sm:p-6 sm:pt-5 sm:pb-4">
      <div class="mt-3 w-full text-center sm:mt-0 sm:text-left dark:text-white">
        <h3 id="modal-title" class="text-base leading-6 font-medium text-gray-900 dark:text-white">
          My Home Page (bossoq.live)
        </h3>
        <div class="mt-2">
          <p class="text-sm text-gray-500 dark:text-gray-300">
            A place to share my thoughts and learn about web development.
          </p>
        </div>
        <hr class="my-2" />
        <div class="mt-2">
          <h3 class="text-base font-medium underline">Changelog</h3>
          {#each changelog as { version, summary, items } (version)}
            <h4 class="mt-2 text-left text-sm font-medium">{version}</h4>
            <div class="mt-1 flex w-full flex-col justify-between text-left">
              <p class="text-sm text-gray-500 dark:text-white">{summary}</p>
              <ul class="list-disc pl-4 text-sm text-gray-500 dark:text-white">
                {#each items as item (item)}
                  <li>{item}</li>
                {/each}
              </ul>
            </div>
          {/each}
        </div>
      </div>
    </div>
  </div>
</div>
