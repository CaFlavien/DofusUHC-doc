<script setup lang="ts">
import { withBase } from 'vitepress'

/** Chaque lien : [page, image, texte] */
defineProps<{ liens: string[][]; large?: boolean }>()
</script>

<template>
  <div class="grille" :class="{ large }">
    <a v-for="[page, image, texte] in liens" :key="page" :href="withBase(page)">
      <img :src="withBase(`/img/${image}.png`)" alt="" />
      {{ texte }}
    </a>
  </div>
</template>
