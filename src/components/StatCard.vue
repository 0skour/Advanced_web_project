<script setup>
defineProps(["value", "label", "image"]);
</script>

<template>
  <div class="card stat">
    <img v-if="image" :src="image" class="stat-image" />
    <div class="stat-value">{{ value }}</div>
    <div class="gray">{{ label }}</div>
  </div>
</template>
