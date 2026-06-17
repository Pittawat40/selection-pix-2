<template>
  <section id="coast" class="bg-noir pt-[90px] pb-[70px] text-white">
    <div class="mx-auto max-w-[1320px] px-7">
      <div class="mb-[46px] flex items-start justify-between">
        <h2 class="reveal text-huge font-extrabold">Projects</h2>
        <span
          class="reveal d1 inline-flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.12em]"
        >
          <i class="h-2.5 w-2.5 rounded-full bg-lime" />Collections
        </span>
      </div>

      <div class="mb-6">
        <div
          class="flex items-center gap-8 text-[14px] font-medium text-[#8c8c8c]"
        >
          <button
            v-for="category in ['All', 'Architecture', 'Interior', 'Aerial']"
            :key="category"
            class="pt-6 transition-colors duration-300 hover:text-lime"
            :class="{ 'text-lime ': activeFilter === category }"
            @click="activeFilter = category"
          >
            {{ category }}
          </button>
        </div>
      </div>
      <div class="w-full border-b border-[#6e6e6e] mb-10"></div>

      <div class="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        <div
          v-for="(img, i) in images"
          :key="i"
          class="group relative aspect-[4/3] cursor-pointer overflow-hidden rounded"
        >
          <NuxtImg
            :src="img.src"
            :alt="img.title"
            class="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
            sizes="sm:100vw md:50vw lg:400px"
            loading="lazy"
            format="webp"
            placeholder
          />

          <div
            class="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-black/80 via-transparent to-transparent p-6 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
          >
            <h3 class="text-xl font-bold text-white">{{ img.title }}</h3>
            <p class="text-sm text-white/80">{{ img.location }}</p>
            <div class="mt-2 text-xs text-white/60">👁 {{ img.views }}</div>
          </div>
        </div>
      </div>

      <div class="mt-[60px] grid items-end gap-10 md:grid-cols-2">
        <p
          class="reveal max-w-[430px] text-[15px] leading-[1.6] text-[#9a9a9a]"
        >
          Capture the essence, elevate your space. Present the best angles of
          your property with premium photography that seamlessly blends
          architectural design with visual storytelling, delivering results that
          exceed expectations.
        </p>
        <h2 class="reveal d1 text-huge font-extrabold md:text-right">
          <span class="text-lime">–</span>Selection.
        </h2>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ref, computed } from "vue";

const activeFilter = ref("All");

const images = [
  {
    src: "/images/image-test-9.jpg",
    title: "Silom Residences",
    location: "Bangkok · Architecture",
    views: "1.8K",
  },
  {
    src: "/images/2.png",
    title: "The Urban Haven",
    location: "Sukhumvit · Interior",
    views: "2.1K",
  },
  {
    src: "/images/3.png",
    title: "Riverside Pavilion",
    location: "Charoen Krung · Architecture",
    views: "3.5K",
  },
  {
    src: "/images/image-test-10.jpg",
    title: "Minimalist Loft",
    location: "Thong Lo · Interior",
    views: "1.2K",
  },
  {
    src: "/images/5.png",
    title: "Mountain Retreat",
    location: "Khao Yai · Architecture",
    views: "2.9K",
  },
  {
    src: "/images/6.png",
    title: "Modern Boutique",
    location: "Ari · Aerial",
    views: "950",
  },
  {
    src: "/images/7.png",
    title: "Minimalist Loft",
    location: "Thong Lo · Interior",
    views: "1.2K",
  },
  {
    src: "/images/8.png",
    title: "Mountain Retreat",
    location: "Khao Yai · Architecture",
    views: "2.9K",
  },
  {
    src: "/images/9.png",
    title: "Modern Boutique",
    location: "Ari · Aerial",
    views: "950",
  },
];
</script>
