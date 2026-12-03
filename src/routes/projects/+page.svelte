<script lang="ts">
  import Projects from '#lib/components/Projects.svelte'
  import BackToHome from '#lib/components/BackToHome.svelte'
  import { projects } from '#lib/projects.js'
</script>

<div class="flex h-screen w-full flex-col items-center justify-center bg-white dark:bg-black">
  <h1 class="flex flex-row text-3xl text-teal-800 sm:text-6xl dark:text-teal-200">Projects</h1>
  <span class="my-4"></span>
  <Projects links={projects} />
  <span class="my-4"></span>
  <BackToHome />
</div>
