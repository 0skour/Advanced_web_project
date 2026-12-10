<script setup>
import { onMounted } from "vue";
import { store, loadData } from "../store.js";
import StatCard from "../components/StatCard.vue";

onMounted(function () {
  loadData();
});
</script>

<template>
  <div v-if="store.driver">
    <div class="hero">
      <p class="small-title">Four-time Formula 1 World Champion</p>
      <h1>Max <span class="orange">Verstappen</span></h1>
      <img src="/images/car.jpg" alt="Red Bull car" class="hero-image" />
      <br />
      <router-link to="/career" class="button">See his career</router-link>
      <router-link to="/quiz" class="button button-dark">Take the quiz</router-link>
    </div>

    <div class="grid">
      <StatCard :value="store.driver.titles" label="World titles" image="/images/trophy.svg" />
      <StatCard :value="store.driver.wins" label="Race wins" image="/images/checkered-flag.svg" />
      <StatCard :value="'#' + store.driver.number" label="Car number" image="/images/helmet.svg" />
      <StatCard :value="store.driver.seasons" label="Seasons in F1" image="/images/flag-nl.svg" />
    </div>

    <div class="two-columns">
      <div class="card">
        <img src="/images/max.jpg" alt="Max Verstappen" class="photo" />
        <h2>About Max</h2>
        <p>{{ store.driver.bio }}</p>
      </div>

      <div class="card">
        <h2>Quick facts</h2>
        <table class="facts">
          <tr>
            <td>Nickname</td>
            <td>{{ store.driver.nickname }}</td>
          </tr>
          <tr>
            <td>Country</td>
            <td>{{ store.driver.country }}</td>
          </tr>
          <tr>
            <td>Born</td>
            <td>{{ store.driver.birthDate }}</td>
          </tr>
          <tr>
            <td>Birthplace</td>
            <td>{{ store.driver.birthPlace }}</td>
          </tr>
          <tr>
            <td>Team</td>
            <td>{{ store.driver.team }}</td>
          </tr>
          <tr>
            <td>F1 debut</td>
            <td>{{ store.driver.debut }}</td>
          </tr>
          <tr>
            <td>Father</td>
            <td>{{ store.driver.father }}</td>
          </tr>
        </table>
      </div>
    </div>
  </div>

  <p v-else>Loading...</p>
</template>
