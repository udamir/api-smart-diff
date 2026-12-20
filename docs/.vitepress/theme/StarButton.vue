<script setup lang="ts">
import { onMounted, ref, watch } from "vue"
import { useData } from "vitepress"

const { isDark } = useData()
const host = ref<HTMLElement>()

async function draw() {
  const { render } = await import("github-buttons")
  render(
    {
      href: "https://github.com/udamir/api-smart-diff",
      "data-text": "Star",
      "data-show-count": true,
      "data-color-scheme": isDark.value ? "dark" : "light",
      "aria-label": "Star udamir/api-smart-diff on GitHub",
    },
    (el) => host.value?.replaceChildren(el),
  )
}

onMounted(draw)
watch(isDark, draw)
</script>

<template>
  <span ref="host" class="star-button" />
</template>

<style scoped>
.star-button {
  display: flex;
  align-items: center;
  height: 20px;
  line-height: 0;
  margin-left: 12px;
}
</style>
