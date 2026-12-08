
<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import TokenService, { authState } from '../services/tokenService'

const router = useRouter()
const drawer = ref(true)

const user = ref(TokenService.getUser() || {})

const isAuthenticated = authState
console.warn('AUTHENTICATION CHECK:', isAuthenticated.value)



const userName = computed(() =>
  user.value?.name || 'Guest'
)

const userRole = computed(() =>
  user.value?.roles?.join(', ') || 'User'
)
function logout() {
  TokenService.removeToken()
  user.value = {}
  window.location.href = '/login'

}
</script>

<template>
  <!-- Navigation Drawer -->
  <v-navigation-drawer
    v-if="isAuthenticated"
    v-model="drawer"
    color="teal-darken-1"
    theme="dark"
  >
    <div class="text-center pa-4">
      <v-avatar size="80">
        <v-img
          :src="user?.user_image || 'https://picsum.photos/100'"
        />
      </v-avatar>

      <div class="mt-2">{{ userName }}</div>
      <div class="text-caption">{{ userRole }}</div>
    </div>

    <v-divider />

    <v-list nav>
      <v-list-item
        to="/welcome"
        prepend-icon="mdi-view-dashboard"
        title="Dashboard"
      />
      <v-list-item
        to="/landlord"
        prepend-icon="mdi-home-city"
        title="Landlord"
      />
    </v-list>
  </v-navigation-drawer>

  <!-- Navbar -->
  <v-app-bar color="brown-darken-4" theme="dark">

    <v-app-bar-nav-icon
      v-if="isAuthenticated"
      @click="drawer = !drawer"
    />


<v-toolbar-title class="d-flex align-center">
  <img
    src="/logo.png"
    alt="HavenFinds Logo"
    style="width: 65px; height: 55px; object-fit: contain;"
  />
</v-toolbar-title>

    <v-spacer />


<v-btn to="/" variant="text">Home</v-btn>
<v-btn to="/about" variant="text">About</v-btn>
<v-btn to="/properties" variant="text">Properties</v-btn>

<!-- Login -->
<v-btn
  v-if="!isAuthenticated"
  to="/login"
  variant="outlined"
  rounded="pill"
>
  Login
</v-btn>

<!-- Register -->
<v-btn
  v-if="!isAuthenticated"
  to="/sign-up"
  variant="text"
>
  Register
</v-btn>

<!-- Logout -->
<v-btn
  v-if="isAuthenticated"
  @click="logout"
  variant="outlined"
  rounded="pill"
>
  <v-icon start>mdi-logout</v-icon>
  Logout
</v-btn>

  </v-app-bar>
</template>

<style scoped>
</style>
