<template>
  <section id="listings" class="pt-[72px] pb-10">
    <div class="mx-auto max-w-[1320px] px-7">
      <div class="no-scrollbar flex gap-3.5 overflow-x-auto pb-2.5">
        <figure
          v-for="(p, i) in photos"
          :key="p.id"
          class="reveal h-[215px] w-[230px] flex-none overflow-hidden rounded-[18px] bg-card"
        >
          <NuxtImg
            :src="p.src"
            :alt="p.alt"
            class="h-full w-full object-cover"
            width="230"
            height="215"
            sizes="230px"
            loading="lazy"
            format="webp"
          />
        </figure>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
const photos = [
  { id: 3, src: "/images/image-test-3.jpg", alt: "construction" },
  { id: 1, src: "/images/image-test-1.jpg", alt: "construction" },
  { id: 2, src: "/images/image-test-2.jpg", alt: "construction" },
  { id: 4, src: "/images/image-test-4.jpg", alt: "construction" },
  { id: 5, src: "/images/image-test-5.jpg", alt: "construction" },
];
</script>
