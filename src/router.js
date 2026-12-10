import { createRouter, createWebHistory } from "vue-router";

import Home from "./views/Home.vue";
import Career from "./views/Career.vue";
import Season from "./views/Season.vue";
import Stats from "./views/Stats.vue";
import Records from "./views/Records.vue";
import Quiz from "./views/Quiz.vue";
import Fans from "./views/Fans.vue";

const routes = [
  { path: "/", component: Home },
  { path: "/career", component: Career },
  { path: "/career/:year", component: Season },
  { path: "/stats", component: Stats },
  { path: "/records", component: Records },
  { path: "/quiz", component: Quiz },
  { path: "/fans", component: Fans }
];

const router = createRouter({
  history: createWebHistory(),
  routes: routes
});

export default router;
