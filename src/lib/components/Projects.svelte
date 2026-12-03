<script lang="ts" module>
  export interface Project {
    name: string
    demo?: string
    github: string
  }
</script>

<script lang="ts">
  let { links = [] }: { links?: Project[] } = $props()
</script>

<div class="no-scrollbar flex h-1/2 w-fit flex-col overflow-auto sm:h-auto sm:w-3/4 sm:flex-row">
  {#each links as { name, demo, github } (name)}
    <div
      class="mx-0 my-2 flex shrink-0 flex-col items-center justify-center gap-2 rounded-lg border-2 border-cyan-700 px-8 py-6 sm:mx-4 sm:my-4 dark:border-cyan-200"
    >
      <h3 class="text-base font-medium text-cyan-800 sm:text-xl dark:text-cyan-200">{name}</h3>
      {#if demo}
        <a
          href={demo}
          target="_blank"
          rel="noreferrer"
          class="text-blue-800 underline dark:text-blue-200"
        >
          [Live Demo]
        </a>
      {/if}
      <a
        href={github}
        target="_blank"
        rel="noreferrer"
        class="text-blue-800 underline dark:text-blue-200"
      >
        [GitHub]
      </a>
    </div>
  {/each}
</div>
