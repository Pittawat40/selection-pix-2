<template>
  <div class="fixed left-6 top-1/2 z-[90] hidden -translate-y-1/2 flex-col gap-3 md:flex">
    <a
      v-for="s in socials"
      :key="s"
      href="#"
      class="grid h-10 w-10 place-items-center rounded-full bg-noir/55 text-[13px] font-bold text-white backdrop-blur transition duration-300 ease-soft hover:scale-110 hover:bg-lime hover:text-ink"
    >
      {{ s }}
    </a>
  </div>
</template>

<script setup lang="ts">
const socials = ['X', 'IG', 'in']
</script>
