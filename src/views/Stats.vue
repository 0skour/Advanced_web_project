<script setup>
import { onMounted } from "vue";
import { store, loadData } from "../store.js";
import StatCard from "../components/StatCard.vue";
import BarChart from "../components/BarChart.vue";

onMounted(function () {
  loadData();
});

// data for the points chart
function getPoints() {
  const list = [];
  for (let i = 0; i < store.seasons.length; i++) {
    list.push({ label: store.seasons[i].year, value: store.seasons[i].points });
  }
  return list;
}

// data for the wins chart
function getWins() {
  const list = [];
  for (let i = 0; i < store.seasons.length; i++) {
    list.push({ label: store.seasons[i].year, value: store.seasons[i].wins });
  }
  return list;
}

// season with the most wins
function getBestSeason() {
  let best = store.seasons[0];
  for (let i = 0; i < store.seasons.length; i++) {
    if (store.seasons[i].wins > best.wins) {
      best = store.seasons[i];
    }
  }
  return best;
}

// average number of wins per season
function getAverage() {
  return (store.driver.wins / store.driver.seasons).toFixed(1);
}
</script>

<template>
  <h1>Stats</h1>
  <p class="gray">All the numbers of Max's career.</p>

  <div v-if="store.driver">
    <div class="grid">
      <StatCard :value="store.driver.points" label="Career points" />
      <StatCard :value="getAverage()" label="Average wins per season" />
      <StatCard :value="getBestSeason().year" label="Best season" />
      <StatCard :value="getBestSeason().wins" label="Wins in his best season" />
    </div>

    <BarChart title="Points per season" :items="getPoints()" color="#ff6a13" />
    <BarChart title="Wins per season" :items="getWins()" color="#3b6cff" />
  </div>
</template>
