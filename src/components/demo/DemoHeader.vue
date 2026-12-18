<script setup>
import { useDemoStore } from '../../stores/demo.js'

const demo = useDemoStore()
</script>

<template>
  <header><div class="wrap line"><a class="brand" href="index.html"><svg viewBox="0 0 44 44" width="42" height="42"><rect width="44" height="44" fill="#ffba00" rx="12"/><path stroke="white" stroke-width="2.2" fill="none" d="M22 7 35 14.5V29L22 37 9 29V14.5ZM9 14.5 22 22 35 14.5M22 22V37M22 7V15M9 29 16 25M35 29 28 25"/></svg><div>Beehive<small>Institution Admin by Nala</small></div></a><div class="school">Demo CFIT<small>Demo Muhammadiyah</small></div><div class="grow"></div><small id="account">{{ demo.loggedIn ? 'Guru demo' : '' }}</small><div class="group" role="group" aria-label="Tema"><button aria-label="Mode terang" title="Mode terang" :aria-pressed="String(demo.dark === false)" @click="demo.setTheme(false)"><svg class="i" viewBox="0 0 24 24"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg></button><button aria-label="Mode gelap" title="Mode gelap" :aria-pressed="String(demo.dark === true)" @click="demo.setTheme(true)"><svg class="i" viewBox="0 0 24 24"><path d="M20 14.5A8 8 0 0 1 9.5 4 8 8 0 1 0 20 14.5Z"/></svg></button></div><button id="exit" aria-label="Keluar" title="Keluar" :hidden="!demo.loggedIn" @click="demo.logout()"><svg class="i" viewBox="0 0 24 24"><path d="M3 21h11M5 21V4.5A1.5 1.5 0 0 1 6.5 3h6A1.5 1.5 0 0 1 14 4.5V21"/><path d="M11 12h.01" stroke-width="2.6"/><path d="M17 8.5l3.5 3.5-3.5 3.5M20.5 12H16.5"/></svg></button></div></header>
</template>
