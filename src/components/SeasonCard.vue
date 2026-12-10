<script setup>
defineProps(["season"]);
</script>

<template>
  <router-link :to="'/career/' + season.year">
    <div class="card season-card" :class="{ champion: season.position == 1 }">
      <h3>{{ season.year }}</h3>
      <p class="gray">{{ season.team }} - #{{ season.number }}</p>
      <p><b>{{ season.title }}</b></p>

      <p v-if="season.position == 1" class="gold">🏆 World Champion</p>
      <p v-else>Position: P{{ season.position }}</p>

      <p>{{ season.wins }} wins - {{ season.points }} points</p>
    </div>
  </router-link>
</template>
