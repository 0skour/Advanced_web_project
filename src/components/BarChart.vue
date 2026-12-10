<script setup>
const props = defineProps(["title", "items", "color"]);

// the biggest value = 100% of the width
function getWidth(value) {
  let max = 0;
  for (let i = 0; i < props.items.length; i++) {
    if (props.items[i].value > max) {
      max = props.items[i].value;
    }
  }
  return (value / max) * 100 + "%";
}
</script>

<template>
  <div class="card">
    <h2>{{ title }}</h2>

    <div v-for="item in items" :key="item.label" class="bar-row">
      <span class="bar-label">{{ item.label }}</span>
      <div class="bar-background">
        <div class="bar" :style="{ width: getWidth(item.value), backgroundColor: color }"></div>
      </div>
      <span class="bar-value">{{ item.value }}</span>
    </div>
  </div>
</template>
