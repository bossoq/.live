<script lang="ts">
  import Greeting from '#lib/components/Greeting.svelte'
  import Tagline from '#lib/components/Tagline.svelte'
  import Links from '#lib/components/Links.svelte'
</script>

<div class="flex h-screen w-full flex-col items-center justify-center bg-white dark:bg-black">
  <Greeting />
  <span class="my-4"></span>
  <Tagline />
  <span class="my-4"></span>
  <Links />
</div>
