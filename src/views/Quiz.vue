<script setup>
import { ref, onMounted } from "vue";

const questions = ref([]);
const number = ref(0);        // index of the current question
const score = ref(0);
const answer = ref("");       // answer chosen by the user
const finished = ref(false);

onMounted(async function () {
  const res = await fetch("/api/quiz");
  questions.value = await res.json();
});

function choose(option) {
  // you can only answer one time
  if (answer.value != "") {
    return;
  }
  answer.value = option;
  if (option == questions.value[number.value].answer) {
    score.value = score.value + 1;
  }
}

function nextQuestion() {
  answer.value = "";
  if (number.value < questions.value.length - 1) {
    number.value = number.value + 1;
  } else {
    finished.value = true;
  }
}

function restart() {
  number.value = 0;
  score.value = 0;
  answer.value = "";
  finished.value = false;
}

// color of the button after the user answered
function getClass(option) {
  if (answer.value == "") {
    return "";
  }
  if (option == questions.value[number.value].answer) {
    return "right";
  }
  if (option == answer.value) {
    return "wrong";
  }
  return "";
}
</script>

<template>
  <h1>Quiz</h1>
  <p class="gray">Are you a real Max Verstappen fan?</p>

  <img src="/images/helmet.jpg" alt="Max putting on his helmet" class="banner" />

  <div v-if="questions.length > 0 && !finished" class="card quiz">
    <p class="gray">Question {{ number + 1 }} / {{ questions.length }}</p>
    <h2>{{ questions[number].question }}</h2>

    <button
      v-for="option in questions[number].options"
      :key="option"
      class="option"
      :class="getClass(option)"
      @click="choose(option)"
    >
      {{ option }}
    </button>

    <button v-if="answer != ''" class="button" @click="nextQuestion">Next</button>
  </div>

  <div v-if="finished" class="card quiz result">
    <img src="/images/trophy.svg" alt="trophy" class="big-trophy" />
    <h2>Your score: {{ score }} / {{ questions.length }}</h2>
    <p v-if="score == questions.length">Perfect! You are a real fan!</p>
    <p v-else-if="score >= 3">Good job!</p>
    <p v-else>You should watch more F1!</p>
    <button class="button" @click="restart">Try again</button>
  </div>
</template>
