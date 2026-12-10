<script setup>
import { ref, onMounted } from "vue";
import { store, loadData } from "../store.js";
import SeasonCard from "../components/SeasonCard.vue";

const onlyTitles = ref(false);

onMounted(function () {
  loadData();
});

// returns the seasons to show (all of them or only the titles)
function getSeasons() {
  if (onlyTitles.value == false) {
    return store.seasons;
  }

  const result = [];
  for (let i = 0; i < store.seasons.length; i++) {
    if (store.seasons[i].position == 1) {
      result.push(store.seasons[i]);
    }
  }
  return result;
}
</script>

<template>
  <h1>Career</h1>
  <p class="gray">From 2015 to 2026. Click on a season to see more.</p>

  <img src="/images/trophy.jpg" alt="Max with a trophy" class="banner" style="object-position: center 70%" />

  <label>
    <input type="checkbox" v-model="onlyTitles" />
    Show only the championship seasons
  </label>

  <div class="grid">
    <SeasonCard v-for="season in getSeasons()" :key="season.year" :season="season" />
  </div>
</template>
