<script setup>
import { reactive, ref } from 'vue'
import { useRouter } from 'vue-router'
import api from '@/services/api'

const router = useRouter()
const loading = ref(false)
const error = ref('')
const fieldErrors = ref({})
const form = reactive({
  name: '',
  email: '',
  phone: '',
  password: '',
  password_confirmation: '',
})

async function submit() {
  loading.value = true
  error.value = ''
  fieldErrors.value = {}
  try {
    const { data } = await api.post('/landlords/register', form)

    localStorage.setItem('token', data.token)   // use the same key your login page uses
    localStorage.setItem('user', JSON.stringify(data.user))
    api.defaults.headers.common.Authorization = `Bearer ${data.token}`

    router.push({ name: 'LandlordDashboard' })  // must match the name in router/index.js
  } catch (e) {
    fieldErrors.value = e.response?.data?.errors || {}
    error.value = e.response?.data?.message || 'Something went wrong.'
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <v-container class="d-flex align-center justify-center" style="min-height: 70vh">
    <v-card class="pa-8 w-100" max-width="600" rounded="lg">
      <h2 class="text-h5 font-weight-bold mb-1">Create your host account</h2>
      <p class="text-medium-emphasis mb-6">
        For landlords, property owners and Airbnb or short-term rental hosts.
      </p>

      <v-form @submit.prevent="submit">
        <v-text-field
          v-model="form.name"
          label="Full name"
          :error-messages="fieldErrors.name"
        />
        <v-text-field
          v-model="form.email"
          label="Email"
          type="email"
          :error-messages="fieldErrors.email"
        />
        <v-text-field
          v-model="form.phone"
          label="Phone (e.g. 0712345678)"
          :error-messages="fieldErrors.phone_number"
        />
        <v-text-field
          v-model="form.password"
          label="Password"
          type="password"
          :error-messages="fieldErrors.password"
        />
        <v-text-field
          v-model="form.password_confirmation"
          label="Confirm password"
          type="password"
        />

        <v-alert v-if="error" type="error" class="mb-4">{{ error }}</v-alert>

        <v-btn type="submit" color="primary" size="large" block :loading="loading">
          Create account
        </v-btn>
      </v-form>
    </v-card>
  </v-container>
</template>