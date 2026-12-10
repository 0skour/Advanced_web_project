<template>
  <nav class="navbar">
    <router-link to="/" class="logo">
      <img src="/images/helmet.svg" alt="helmet" />
      MAX <span class="orange">VERSTAPPEN</span>
    </router-link>

    <div class="links">
      <router-link to="/">Home</router-link>
      <router-link to="/career">Career</router-link>
      <router-link to="/stats">Stats</router-link>
      <router-link to="/records">Records</router-link>
      <router-link to="/quiz">Quiz</router-link>
      <router-link to="/fans">Fans</router-link>
    </div>
  </nav>

  <div class="container">
    <router-view></router-view>
  </div>

  <footer class="footer">
    <img src="/images/checkered-flag.svg" alt="flag" />
    <p>Advanced Web Programming - Final Project</p>
    <p class="small">Fan website, not official. Photos used for educational purposes only.</p>
  </footer>
</template>
