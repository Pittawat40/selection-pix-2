<template>
  <section
    id="agents"
    class="relative overflow-hidden bg-[#a5b0b4] py-24 text-white"
  >
    <div class="mx-auto max-w-[1320px] px-7">
      <div class="grid items-center gap-20 md:grid-cols-2">
        <div class="mb-10">
          <div class="reveal mb-[26px] flex gap-2">
            <span
              v-for="f in filters"
              :key="f"
              class="rounded-[30px] border border-white/50 px-4 py-2 text-[13px] transition duration-300 hover:bg-white hover:text-ink"
              >{{ f }}</span
            >
            <span
              class="grid h-[38px] w-[38px] place-items-center rounded-[30px] border border-white/50 transition duration-300 hover:bg-white hover:text-ink"
              >→</span
            >
          </div>

          <span
            class="reveal d1 inline-flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.12em]"
          >
            <i class="h-2.5 w-2.5 rounded-full bg-white" />Agents
          </span>

          <h2 class="reveal d2 mt-[18px] text-mega font-extrabold leading-[1]">
            Are you<br />looking for<span class="text-lime">–</span><br />a
            aesthetic<br /><span class="text-lime">–</span>home?
          </h2>
        </div>

        <!-- stacked cards -->
        <div class="reveal d2 group relative h-[480px]">
          <div
            v-for="(img, i) in images"
            :key="i"
            :class="[
              'absolute overflow-hidden rounded-2xl shadow-[0_30px_60px_-20px_rgba(0,0,0,0.4)] transition-transform duration-500 ease-soft',
              img.class,
            ]"
          >
            <img
              :src="img.src"
              :alt="img.alt"
              class="h-full w-full object-cover"
            />
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
const filters = ["Real Estate", "Hotel", "Residential"];

const images = [
  {
    src: "/images/image-test-6.jpg",
    alt: "house",
    class:
      "right-0 top-0 h-[46%] w-[62%] rotate-[7deg] group-hover:rotate-[10deg] group-hover:-translate-y-24",
  },
  {
    src: "/images/image-test-7.jpg",
    alt: "cabin",
    class: "right-[14%] top-[18%] z-[2] h-[48%] w-[58%] -rotate-[4deg]",
  },
  {
    src: "/images/image-test-8.jpg",
    alt: "cabin in nature",
    class:
      "bottom-0 left-0 z-[3] h-[58%] w-[70%] rotate-[3deg] group-hover:rotate-0 group-hover:translate-y-20",
  },
];
</script>
