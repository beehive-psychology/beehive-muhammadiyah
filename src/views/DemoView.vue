<script setup>
import { onMounted } from 'vue'
import { useDemoStore } from '../stores/demo.js'
import DemoHeader from '../components/demo/DemoHeader.vue'
import DemoModal from '../components/demo/DemoModal.vue'
import LoginScreen from '../components/demo/screens/LoginScreen.vue'
import HomeScreen from '../components/demo/screens/HomeScreen.vue'
import DetailScreen from '../components/demo/screens/DetailScreen.vue'
import SampleScreen from '../components/demo/screens/SampleScreen.vue'
import MentalScreen from '../components/demo/screens/MentalScreen.vue'
import RegisterScreen from '../components/demo/screens/RegisterScreen.vue'
import ReportReader from '../components/shared/ReportReader.vue'

const demo = useDemoStore()
const screens = { login: LoginScreen, home: HomeScreen, detail: DetailScreen, sample: SampleScreen, mental: MentalScreen, daftar: RegisterScreen, enrol: RegisterScreen }

onMounted(() => demo.start())
</script>

<template>
  <DemoHeader />
  <main class="wrap" id="main"><component :is="screens[demo.screen]" /></main>
  <DemoModal />
  <div role="status" id="toast">{{ demo.toast }}</div>
  <ReportReader />
</template>
