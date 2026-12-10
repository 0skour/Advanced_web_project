<script setup>
import { onMounted } from "vue";
import { store, loadData } from "../store.js";

onMounted(function () {
  loadData();
});
</script>

<template>
  <h1>Records</h1>
  <p class="gray">Some of the F1 records that Max holds.</p>

  <div class="grid grid-3">
    <div v-for="record in store.records" :key="record.title" class="card record">
      <div class="record-icon">{{ record.icon }}</div>
      <div class="record-value">{{ record.value }}</div>
      <h3>{{ record.title }}</h3>
      <p class="gray">{{ record.detail }}</p>
    </div>
  </div>
</template>
