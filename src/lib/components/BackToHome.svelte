<script lang="ts">
  import IconButton from '#lib/components/IconButton.svelte'
  import HomeIcon from '#lib/components/Icons/HomeIcon.svelte'
  import { resolve } from '$app/paths'
</script>

<div class="flex flex-col flex-wrap justify-center font-medium sm:flex-row">
  <IconButton href={resolve('/')}>
    <span class="fill-black dark:fill-white"><HomeIcon /></span>Back to Home
  </IconButton>
</div>
