<template>
  <div>
    <!-- scroll progress bar -->
    <div
      class="fixed left-0 bottom-0 z-[120] h-1 bg-pink transition-[width] duration-100 ease-linear"
      :style="{ width: progress + '%' }"
    />

    <SocialDock />
    <TheNav />
    <NuxtPage />
  </div>
</template>

<script setup lang="ts">
const progress = useScrollProgress()
</script>
