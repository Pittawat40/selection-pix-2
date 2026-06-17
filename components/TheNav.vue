<template>
  <nav class="hero-load l1 absolute inset-x-0 top-0 z-[80] py-6">
    <div class="mx-auto flex max-w-[1320px] items-center justify-between px-7">
      <div class="flex gap-2">
        <a
          v-for="(item, i) in items"
          :key="item.label"
          :href="item.href"
          class="rounded-[30px] border px-4 py-[9px] text-[13.5px] font-medium transition duration-300 ease-soft"
          :class="active === i
            ? 'border-ink bg-ink text-white'
            : 'border-ink/30 text-ink hover:border-ink hover:bg-ink hover:text-white'"
          @click="active = i"
        >
          {{ item.label }}
        </a>
      </div>

      <div class="hidden items-center gap-7 text-[13.5px] font-medium text-ink md:flex">
        <a href="#footer">Contact</a>
        <a href="#listings" class="group flex items-center gap-2">
          Start Exploring
          <span class="transition-transform duration-300 ease-soft group-hover:translate-x-1.5">→</span>
        </a>
      </div>
    </div>
  </nav>
</template>

<script setup lang="ts">
const items = [
  { label: 'Home', href: '#' },
  { label: 'Work in progress', href: '#concept' },
  { label: 'Agents', href: '#agents' },
  { label: 'Collection', href: '#coast' },
  { label: 'About Us', href: '#footer' }
]
const active = ref(0)
</script>
