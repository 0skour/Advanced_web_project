<script setup>
import { ref, onMounted, watch } from "vue";
import { useRoute } from "vue-router";
import StatCard from "../components/StatCard.vue";

const route = useRoute();
const season = ref(null);
const notFound = ref(false);

// get the season from the backend with the year in the url
async function loadSeason() {
  const res = await fetch("/api/seasons/" + route.params.year);

  if (res.status == 404) {
    notFound.value = true;
  } else {
    season.value = await res.json();
    notFound.value = false;
  }
}

onMounted(function () {
  loadSeason();
});

// when we click on previous / next, the url changes so we load the new season
watch(
  function () {
    return route.params.year;
  },
  function () {
    loadSeason();
  }
);
</script>

<template>
  <router-link to="/career" class="gray">← Back to all seasons</router-link>

  <p v-if="notFound">This season does not exist.</p>

  <div v-if="season && !notFound">
    <div class="season-header" :class="{ champion: season.position == 1 }">
      <div>
        <p class="small-title">{{ season.team }} - Car #{{ season.number }}</p>
        <h1 class="big-year">{{ season.year }}</h1>
        <h2>{{ season.title }}</h2>
      </div>
      <img v-if="season.position == 1" src="/images/trophy.svg" alt="trophy" class="big-trophy" />
    </div>

    <div class="grid">
      <StatCard :value="'P' + season.position" label="Final position" />
      <StatCard :value="season.wins" label="Wins" />
      <StatCard :value="season.points" label="Points" />
    </div>

    <div class="card">
      <h2>Summary</h2>
      <p>{{ season.summary }}</p>
      <p><b>Teammate:</b> {{ season.teammate }}</p>
    </div>

    <div class="pager">
      <router-link v-if="season.year > 2015" :to="'/career/' + (season.year - 1)" class="button button-dark">
        ← {{ season.year - 1 }}
      </router-link>
      <span v-else></span>

      <router-link v-if="season.year < 2026" :to="'/career/' + (season.year + 1)" class="button">
        {{ season.year + 1 }} →
      </router-link>
    </div>
  </div>
</template>
