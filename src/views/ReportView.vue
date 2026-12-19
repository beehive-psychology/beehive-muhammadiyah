<script setup>
import AppHeader from '../components/layout/AppHeader.vue'
import ReportHero from '../components/report/ReportHero.vue'
import LevelDistribution from '../components/report/LevelDistribution.vue'
import CognitiveChart from '../components/report/CognitiveChart.vue'
import DevelopmentSteps from '../components/report/DevelopmentSteps.vue'
import ContinuitySection from '../components/report/ContinuitySection.vue'
import RiasecSection from '../components/report/RiasecSection.vue'
import SdqSection from '../components/report/SdqSection.vue'
import FindingsSection from '../components/report/FindingsSection.vue'
import GuideSection from '../components/report/GuideSection.vue'
import SampleReports from '../components/report/SampleReports.vue'
import ActionPlan from '../components/report/ActionPlan.vue'
import DataNotes from '../components/report/DataNotes.vue'
import ContactCta from '../components/report/ContactCta.vue'
import ReportReader from '../components/shared/ReportReader.vue'
import { useReveal } from '../composables/useReveal.js'

useReveal()
</script>

<template>
  <AppHeader />
  <main id="awal" class="wrap">
    <ReportHero />
    <LevelDistribution />
    <CognitiveChart />
    <DevelopmentSteps />
    <ContinuitySection />
    <RiasecSection />
    <SdqSection />
    <FindingsSection />
    <GuideSection />
    <SampleReports />
    <ActionPlan />
    <DataNotes />
    <ContactCta />
  </main>
  <ReportReader />
</template>
