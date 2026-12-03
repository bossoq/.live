<script lang="ts">
  import './layout.css'
  import { onMount } from 'svelte'
  import Head from '#lib/components/Head.svelte'
  import Menu from '#lib/components/Menu.svelte'
  import ThemeSelector from '#lib/components/ThemeSelector.svelte'
  import Modal from '#lib/components/Modal.svelte'
  import { initTheme, ui } from '#lib/state.svelte.js'
  import type { LayoutProps } from './$types'

  let { children }: LayoutProps = $props()

  const url = 'https://bossoq.live'
  const title = 'bossoq.live'
  const description = "Hello there, I'm bossoq."

  const menuItems = [{ name: 'Made by bossoq', url: 'https://github.com/bossoq/.live' }]
  const imageUrl = `${url}/screenshot.jpg`
  const gtagId = 'G-N0EVPLJVD3'
  const themeIcons: [string, string] = ['🌞 Toggle Light mode', '🌙 Toggle Dark mode']

  onMount(initTheme)
</script>

<Head {title} {description} {url} {imageUrl} {gtagId} />
<main class={{ dark: ui.darkTheme }}>
  <ThemeSelector {themeIcons} />
  <Menu items={menuItems} />
  {#if ui.modalOpen}
    <Modal />
  {/if}
  {@render children()}
</main>
