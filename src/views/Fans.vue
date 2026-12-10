<script setup>
import { ref, onMounted } from "vue";

const messages = ref([]);
const name = ref("");
const text = ref("");
const error = ref("");

async function getMessages() {
  const res = await fetch("/api/messages");
  messages.value = await res.json();
}

async function sendMessage() {
  if (name.value == "" || text.value == "") {
    error.value = "Please write your name and a message.";
    return;
  }
  error.value = "";

  await fetch("/api/messages", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name: name.value, text: text.value })
  });

  text.value = "";
  getMessages(); // reload the list with the new message
}

onMounted(function () {
  getMessages();
});
</script>

<template>
  <h1>Fan Wall</h1>
  <p class="gray">Leave a message for Max and the other fans.</p>

  <img src="/images/pitlane.jpg" alt="Red Bull cars in the pit lane" class="banner" />

  <div class="two-columns">
    <div class="card">
      <h2>Write a message</h2>
      <input v-model="name" placeholder="Your name" />
      <textarea v-model="text" rows="4" placeholder="Your message"></textarea>
      <p v-if="error != ''" class="error">{{ error }}</p>
      <button class="button" @click="sendMessage">Send</button>
    </div>

    <div>
      <h2>{{ messages.length }} messages</h2>
      <div v-for="(message, index) in messages" :key="index" class="card">
        <b>{{ message.name }}</b>
        <span class="gray small"> - {{ message.date }}</span>
        <p>{{ message.text }}</p>
      </div>
    </div>
  </div>
</template>
