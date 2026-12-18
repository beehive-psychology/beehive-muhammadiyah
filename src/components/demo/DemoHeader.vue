<script setup>
import { useDemoStore } from '../../stores/demo.js'

const demo = useDemoStore()
</script>

<template>
  <header><div class="wrap line"><a class="brand" href="index.html"><svg viewBox="0 0 44 44" width="42" height="42"><rect width="44" height="44" fill="#ffba00" rx="12"/><path stroke="white" stroke-width="2.2" fill="none" d="M22 7 35 14.5V29L22 37 9 29V14.5ZM9 14.5 22 22 35 14.5M22 22V37M22 7V15M9 29 16 25M35 29 28 25"/></svg><div>Beehive<small>Institution Admin by Nala</small></div></a><div class="school">Demo CFIT<small>Demo Muhammadiyah</small></div><div class="grow"></div><small id="account">{{ demo.loggedIn ? 'Guru demo' : '' }}</small><div class="group"><button aria-label="Mode terang" :aria-pressed="String(demo.dark === false)" @click="demo.setTheme(false)">☀</button><button aria-label="Mode gelap" :aria-pressed="String(demo.dark === true)" @click="demo.setTheme(true)">☾</button></div><button id="exit" :hidden="!demo.loggedIn" @click="demo.logout()">⏻　Keluar</button></div></header>
</template>
