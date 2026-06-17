<template>
  <section id="concept" class="pt-[60px] pb-[90px]">
    <div id="listings" class="pb-28">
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
    </div>

    <div class="mx-auto max-w-[1320px] px-7">
      <div class="grid items-start gap-[60px] md:grid-cols-[1.1fr_1fr]">
        <h2 class="reveal text-h2 font-extrabold">
          Quality<br /><span class="text-lime">–</span
          >Urbanity<br />Sustainability
        </h2>

        <div>
          <span
            class="reveal inline-flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.12em]"
          >
            <i class="h-2.5 w-2.5 rounded-full bg-lime" />Work in progress
          </span>
          <p
            class="reveal d1 mt-[18px] max-w-[430px] text-[15.5px] leading-[1.65] text-ink-soft"
          >
            More than just capturing images, it’s about conveying the true value
            and story of a space. Our real estate photography focuses on
            highlighting architectural details and captivating atmospheres to
            create a powerful first impression. We help your property stand out,
            attract the right audience, and close deals faster.
          </p>
          <a
            href="#coast"
            class="reveal d2 mt-[26px] inline-flex items-center gap-2.5 rounded-[30px] bg-noir px-[22px] py-[13px] text-sm font-medium text-white transition-transform duration-300 ease-soft hover:-translate-y-[3px]"
          >
            Discover More
          </a>
        </div>
      </div>

      <div
        class="mt-16 grid grid-cols-2 gap-7 border-t border-line pt-7 md:grid-cols-4"
      >
        <div v-for="(s, i) in specs" :key="s.k" class="reveal" :class="`d${i}`">
          <div class="text-[11.5px] uppercase tracking-[0.08em] text-ink-soft">
            {{ s.k }}
          </div>
          <div class="mt-2 text-spec font-semibold" v-html="s.v" />
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
const specs = [
  { k: "Photography", v: "Selection Pix" },
  { k: "Total projects", v: "15" },
  { k: "Year", v: "2026" },
  { k: "Location", v: "Bangkok, Thailand" },
];
const photos = [
  { id: 3, src: "/images/6.png", alt: "construction" },
  { id: 1, src: "/images/2.png", alt: "construction" },
  { id: 2, src: "/images/7.png", alt: "construction" },
  { id: 4, src: "/images/image-test-4.jpg", alt: "construction" },
  { id: 5, src: "/images/image-test-5.jpg", alt: "construction" },
];
</script>
