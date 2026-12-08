<script setup>
import { RouterView, RouterLink, useRouter } from 'vue-router'
import api from './services/api'
import TokenService, { authState } from './services/tokenService'

const router = useRouter()

async function logout() {
  try {
    await api.post('/logout')
  } catch {
    // Sign out on this device even if the server call fails
  }
  TokenService.removeToken()
  router.push('/login')
}
</script>

<template>
  <v-app>
    <div class="app">
      <header>
        <h2>HavenFinds</h2>

        <nav>
          <RouterLink to="/">Home</RouterLink>
          <RouterLink to="/about">About</RouterLink>
          <RouterLink to="/properties">Properties</RouterLink>
          <RouterLink v-if="authState && TokenService.hasRole('owner')" to="/landlord">Dashboard</RouterLink>

          <v-btn v-if="!authState" to="/login" color="white" variant="outlined" rounded="pill">
            Login
          </v-btn>
          <v-btn v-else color="white" variant="outlined" rounded="pill" @click="logout">
            Logout
          </v-btn>
        </nav>
      </header>

      <v-main>
        <RouterView />
      </v-main>

      <footer>
        <p>HavenFinds | Property Management System</p>
      </footer>
    </div>
  </v-app>
</template>

<style>
* {
  box-sizing: border-box;
}

body {
  margin: 0;
  font-family: Arial, sans-serif;
  color: #3e2723;
}

header {
  background: #3e2723;
  color: white;
  padding: 20px 8%;
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 15px;
}

nav {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 20px;
}

nav a {
  color: white;
  text-decoration: none;
}

main {
  min-height: 70vh;
}

footer {
  background: #3e2723;
  color: white;
  text-align: center;
  padding: 20px;
}
</style>