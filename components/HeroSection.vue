<template>
  <header class="relative h-screen min-h-[680px] w-full overflow-hidden">
    <!-- Base sky / sand gradient -->
    <div
      class="absolute inset-0"
      style="
        background: linear-gradient(
          180deg,
          #e8edf0 0%,
          #dfe6ea 38%,
          #cdd8dc 100%
        );
      "
    ></div>
    <div
      class="absolute inset-0"
      style="
        background: radial-gradient(
          120% 80% at 50% 8%,
          #eef2f4 0%,
          #dde6ea 55%,
          #c6d2d6 100%
        );
      "
    ></div>

    <!-- House cutout, parallax -->
    <div
      class="house-load absolute inset-0 z-[2] top-[15%] w-full h-full bg-cover bg-center bg-no-repeat will-change-transform opacity-100"
      :style="{ backgroundImage: `url('${main1}')` }"
    ></div>
    <div
      ref="house"
      class="house-load absolute inset-0 z-[0] top-[15%] w-full h-full bg-cover bg-center bg-no-repeat will-change-transform"
      :style="{ backgroundImage: `url('${main2}')` }"
    ></div>

    <div class="relative z-[1] h-full w-full">
      <!-- Giant background word -->
      <div
        ref="word"
        class="pointer-events-none absolute inset-x-0 top-[10%] left-[5%] grid place-items-center will-change-transform"
      >
        <div class="flex flex-col justify-start">
          <span
            class="text-[320px] font-extrabold text-white opacity-[0.97] leading-[1]"
            style="text-shadow: 0 30px 70px rgba(120, 135, 140, 0.25)"
            >Selection
          </span>
          <span
            class="text-[200px] font-extrabold text-white opacity-[0.97] leading-[0.8]"
            style="text-shadow: 0 30px 70px rgba(120, 135, 140, 0.25)"
            >Pix
          </span>
        </div>
      </div>
    </div>
  </header>
</template>

<script setup lang="ts">
import main1 from "~/assets/images/main-1.png";
import main2 from "~/assets/images/main-2.png";

const word = ref<HTMLElement | null>(null);
const house = ref<HTMLElement | null>(null);
let onScroll: (() => void) | null = null;

onMounted(() => {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  let ticking = false;
  const update = () => {
    const y = window.scrollY;
    if (y < window.innerHeight) {
      if (word.value) word.value.style.transform = `translateY(${y * -0.18}px)`;
      if (house.value)
        house.value.style.transform = `translateY(${y * 0.14}px) scale(${1 + y * 0.00008})`;
    }
    ticking = false;
  };
  onScroll = () => {
    if (!ticking) {
      requestAnimationFrame(update);
      ticking = true;
    }
  };
  window.addEventListener("scroll", onScroll, { passive: true });
});

onUnmounted(() => {
  if (onScroll) window.removeEventListener("scroll", onScroll);
});
</script>

<style scoped>
.hotspot {
  box-shadow: 0 0 0 4px rgba(255, 255, 255, 0.25);
  animation: hotspot-pulse 2.4s ease-in-out infinite;
}

@keyframes hotspot-pulse {
  0%,
  100% {
    box-shadow: 0 0 0 4px rgba(255, 255, 255, 0.25);
  }
  50% {
    box-shadow: 0 0 0 8px rgba(255, 255, 255, 0.12);
  }
}

@media (prefers-reduced-motion: reduce) {
  .hotspot {
    animation: none;
  }
}
</style>
