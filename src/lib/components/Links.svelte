<script lang="ts">
  import IconButton from '#lib/components/IconButton.svelte'
  import GithubIcon from '#lib/components/Icons/GithubIcon.svelte'
  import BriefcaseIcon from '#lib/components/Icons/BriefcaseIcon.svelte'
  import ProjectIcon from '#lib/components/Icons/ProjectIcon.svelte'
  import { resolve } from '$app/paths'
</script>

<div class="flex flex-col flex-wrap justify-center font-medium sm:flex-row">
  <IconButton href="https://github.com/bossoq">
    <span class="fill-black dark:fill-white"><GithubIcon /></span>GitHub
  </IconButton>
  <IconButton href="https://resume.bossoq.live">
    <span class="fill-black dark:fill-white"><BriefcaseIcon /></span>Résumé
  </IconButton>
  <IconButton href={resolve('/projects')}>
    <span class="fill-black dark:fill-white"><ProjectIcon /></span>Projects
  </IconButton>
</div>
