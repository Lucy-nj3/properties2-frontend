<script setup>
import { ref, reactive, computed, onMounted, onBeforeUnmount } from 'vue'
import api from '@/services/api'
import { Bar, Doughnut, Line } from 'vue-chartjs'
import {
  Chart as ChartJS, Tooltip, Legend, BarElement, ArcElement,
  LineElement, PointElement, CategoryScale, LinearScale, Filler,
} from 'chart.js'

ChartJS.register(Tooltip, Legend, BarElement, ArcElement, LineElement, PointElement, CategoryScale, LinearScale, Filler)

const loading = ref(true)
const saving = ref(false)
const editing = ref(false)
const form = ref(null)
const snack = reactive({ show: false, text: '', color: 'success' })
const notify = (text, color = 'success') => Object.assign(snack, { show: true, text, color })
const money = n => 'KES ' + Number(n || 0).toLocaleString('en-KE')
const unwrap = r => r.data?.data ?? r.data

// ---------- owner details ----------
const fields = [
  { key: 'full_name', label: 'Full name', icon: 'mdi-account-outline', req: true },
  { key: 'company_name', label: 'Business name (optional)', icon: 'mdi-domain' },
  { key: 'email', label: 'Email', icon: 'mdi-email-outline', req: true, type: 'email' },
  { key: 'phone', label: 'Phone number', icon: 'mdi-phone-outline', req: true },
  { key: 'id_number', label: 'National ID / Passport', icon: 'mdi-card-account-details-outline', req: true },
  { key: 'mpesa_number', label: 'M-Pesa number', icon: 'mdi-cellphone-check' },
  { key: 'address', label: 'Address', icon: 'mdi-map-marker-outline', wide: true },
]
const profile = reactive(Object.fromEntries(fields.map(f => [f.key, ''])))
const rulesFor = f => [
  ...(f.req ? [v => !!v || 'Required'] : []),
  ...(f.type === 'email' ? [v => /.+@.+\..+/.test(v) || 'Invalid email'] : []),
]

// ---------- dashboard data ----------
const stats = reactive({ total_properties: 0, total_units: 0, occupied_units: 0, tenants: 0, monthly_income: 0, pending_rent: 0, open_maintenance: 0 })
const data = reactive({
  income: { labels: [], collected: [], expected: [] },
  types: { labels: [], values: [] },
  expenses: { labels: [], values: [] },
})
const occupancy = computed(() => stats.total_units ? Math.round(stats.occupied_units / stats.total_units * 100) : 0)

const cards = computed(() => [
  { icon: 'mdi-home-city-outline', color: 'primary', value: stats.total_properties, label: 'Properties' },
  { icon: 'mdi-account-group-outline', color: 'success', value: stats.tenants, label: `Tenants · ${occupancy.value}% occupied` },
  { icon: 'mdi-cash-multiple', color: 'amber-darken-2', value: money(stats.monthly_income), label: 'Collected this month' },
  { icon: 'mdi-clock-alert-outline', color: 'error', value: money(stats.pending_rent), label: `Pending rent · ${stats.open_maintenance} open repair(s)` },
])

// ---------- charts ----------
const opts = { responsive: true, maintainAspectRatio: false, plugins: { legend: { position: 'bottom' } } }
const dough = (labels, d, backgroundColor) => ({ labels, datasets: [{ data: d, backgroundColor }] })

const incomeChart = computed(() => ({
  labels: data.income.labels,
  datasets: [
    { label: 'Collected', data: data.income.collected, backgroundColor: '#4CAF50', borderRadius: 6 },
    { label: 'Expected', data: data.income.expected, backgroundColor: '#B0BEC5', borderRadius: 6 },
  ],
}))
const occupancyChart = computed(() =>
  dough(['Occupied', 'Vacant'], [stats.occupied_units, Math.max(stats.total_units - stats.occupied_units, 0)], ['#43A047', '#E0E0E0']))
const typeChart = computed(() =>
  dough(data.types.labels, data.types.values, ['#6D4C41', '#FFB300', '#43A047', '#1E88E5', '#8E24AA']))
const expenseChart = computed(() => ({
  labels: data.expenses.labels,
  datasets: [{ label: 'Expenses', data: data.expenses.values, borderColor: '#E53935', backgroundColor: 'rgba(229,57,53,.15)', fill: true, tension: 0.35 }],
}))

// ---------- API ----------
async function load() {
  try {
    const [p, d, s] = await Promise.all([
      api.get('/profile'),
      api.get('/dashboard'),
      api.get('/subscription').catch(() => null),
    ])
    Object.assign(profile, unwrap(p))
    if (s) Object.assign(sub, unwrap(s))
    const dash = unwrap(d)
    Object.assign(stats, dash.stats)
    Object.assign(data, { income: dash.monthly_income, types: dash.property_types, expenses: dash.expenses })
  } catch (e) {
    notify(e.response?.data?.message || 'Could not load dashboard', 'error')
  } finally {
    loading.value = false
  }
}

async function save() {
  if (!(await form.value.validate()).valid) return
  saving.value = true
  try {
    await api.put('/profile', { ...profile })
    editing.value = false
    notify('Details saved')
  } catch (e) {
    notify(e.response?.data?.message || 'Could not save', 'error')
  } finally {
    saving.value = false
  }
}

// ---------- M-Pesa subscription ----------
// Price comes from the server: KES 500/month + KES 100 per property above 10
const sub = reactive({ is_active: false, ends_at: null, latest_status: null, property_count: 0, amount_due: 0 })
const dialog = ref(false)
const phone = ref('')
const paying = ref(false)
const waiting = ref(false)
let timer
let idemKey

const stop = () => clearInterval(timer)
onBeforeUnmount(stop)

function openDialog() {
  phone.value = profile.mpesa_number || profile.phone
  idemKey = 'sub-' + Date.now() + '-' + Math.random().toString(36).slice(2, 10) // one key per attempt, safe to retry
  waiting.value = false
  dialog.value = true
}

async function pay() {
  const msisdn = phone.value.replace(/[\s+-]/g, '').replace(/^0/, '254')
  if (!/^254[17]\d{8}$/.test(msisdn)) return notify('Enter a valid Safaricom number', 'error')
  paying.value = true
  try {
    await api.post('/subscribe', { phone_number: msisdn, idempotency_key: idemKey })
    waiting.value = true
    let tries = 0
    timer = setInterval(async () => {
      tries++
      try {
        const s = unwrap(await api.get('/subscription'))
        if (s.is_active && s.latest_status === 'active') {
          Object.assign(sub, s); stop(); dialog.value = false
          notify('Subscription active. Thank you!')
        } else if (['failed', 'unknown'].includes(s.latest_status) || tries >= 22) {
          stop(); waiting.value = false
          notify('Payment not completed', 'error')
        }
      } catch { /* keep polling */ }
    }, 4000)
  } catch (e) {
    notify(e.response?.data?.message || 'Could not start M-Pesa payment', 'error')
  } finally {
    paying.value = false
  }
}

onMounted(load)
</script>

<template>
  <v-container fluid class="pa-4 pa-md-8">
    <!-- Header -->
    <div class="d-flex flex-wrap align-center ga-3 mb-4">
      <div>
        <h1 class="text-h4 font-weight-bold">
          Welcome back<span v-if="profile.full_name">, {{ profile.full_name.split(' ')[0] }}</span>
        </h1>
        <p class="text-medium-emphasis">Here is how your properties are performing.</p>
      </div>
      <v-spacer />
      <!-- Change `to` if your Add Property route differs -->
      <v-btn color="primary" size="large" rounded="pill" prepend-icon="mdi-plus-circle-outline" to="/add-property">
        Add Property
      </v-btn>
    </div>

    <!-- Subscription -->
    <v-card rounded="xl" elevation="3" class="pa-4 mb-4 d-flex flex-wrap align-center ga-3">
      <v-icon :color="sub.is_active ? 'success' : 'warning'" size="40">
        {{ sub.is_active ? 'mdi-check-decagram' : 'mdi-crown-outline' }}
      </v-icon>
      <div>
        <div class="text-h6 font-weight-bold">
          {{ sub.is_active ? 'Subscription active' : 'Subscribe to HavenFinds' }}
        </div>
        <div class="text-body-2 text-medium-emphasis">
          {{ sub.is_active ? `Active until ${sub.ends_at}` : `${money(sub.amount_due)} a month, paid with M-Pesa.` }}
        </div>
      </div>
      <v-spacer />
      <v-btn color="primary" size="large" rounded="pill" prepend-icon="mdi-cellphone-check" @click="openDialog">
        {{ sub.is_active ? 'Renew' : 'Subscribe' }}
      </v-btn>
    </v-card>

    <!-- Stat cards -->
    <v-row>
      <v-col v-for="c in cards" :key="c.label" cols="6" md="3">
        <v-card rounded="xl" elevation="3" class="pa-4 text-center" :loading="loading">
          <v-icon :color="c.color" size="36">{{ c.icon }}</v-icon>
          <div class="text-h5 font-weight-bold mt-1">{{ c.value }}</div>
          <div class="text-caption text-medium-emphasis">{{ c.label }}</div>
        </v-card>
      </v-col>
    </v-row>

    <!-- Charts -->
    <v-row class="mt-1">
      <v-col cols="12" md="8">
        <v-card rounded="xl" elevation="3" class="pa-4">
          <v-card-title class="font-weight-bold">Rent income by month</v-card-title>
          <div style="height: 280px"><Bar :data="incomeChart" :options="opts" /></div>
        </v-card>
      </v-col>
      <v-col cols="12" md="4">
        <v-card rounded="xl" elevation="3" class="pa-4">
          <v-card-title class="font-weight-bold">Occupancy</v-card-title>
          <div style="height: 280px"><Doughnut :data="occupancyChart" :options="opts" /></div>
        </v-card>
      </v-col>
      <v-col cols="12" md="7">
        <v-card rounded="xl" elevation="3" class="pa-4">
          <v-card-title class="font-weight-bold">Expenses</v-card-title>
          <div style="height: 240px"><Line :data="expenseChart" :options="opts" /></div>
        </v-card>
      </v-col>
      <v-col cols="12" md="5">
        <v-card rounded="xl" elevation="3" class="pa-4">
          <v-card-title class="font-weight-bold">Properties by type</v-card-title>
          <div style="height: 240px"><Doughnut :data="typeChart" :options="opts" /></div>
        </v-card>
      </v-col>
    </v-row>

    <!-- Owner details -->
    <v-card rounded="xl" elevation="3" class="pa-4 mt-6">
      <v-card-title class="d-flex align-center font-weight-bold">
        <v-icon class="mr-2" color="primary">mdi-account-circle-outline</v-icon>My details
        <v-spacer />
        <v-btn v-if="!editing" variant="tonal" rounded="pill" prepend-icon="mdi-pencil-outline" @click="editing = true">Edit</v-btn>
      </v-card-title>
      <v-form ref="form" @submit.prevent="save">
        <v-row class="mt-1">
          <v-col v-for="f in fields" :key="f.key" cols="12" :md="f.wide ? 12 : 6">
            <v-text-field
              v-model="profile[f.key]" :label="f.label" :type="f.type" :prepend-inner-icon="f.icon"
              :readonly="!editing" :rules="rulesFor(f)" variant="outlined"
            />
          </v-col>
        </v-row>
        <div v-if="editing" class="d-flex justify-end ga-2">
          <v-btn variant="text" @click="editing = false; load()">Cancel</v-btn>
          <v-btn type="submit" color="primary" rounded="pill" :loading="saving" prepend-icon="mdi-content-save-outline">Save details</v-btn>
        </div>
      </v-form>
    </v-card>

    <!-- Subscribe dialog -->
    <v-dialog v-model="dialog" max-width="460" persistent>
      <v-card rounded="xl" class="pa-4">
        <v-card-title class="font-weight-bold">Subscribe with M-Pesa</v-card-title>
        <v-card-text v-if="!waiting">
          <div class="text-h5 font-weight-bold mb-1">{{ money(sub.amount_due) }} / month</div>
          <div class="text-body-2 text-medium-emphasis mb-4">
            For {{ sub.property_count }} propert{{ sub.property_count === 1 ? 'y' : 'ies' }}.
            <span v-if="!sub.property_count">Add a property first, then subscribe.</span>
          </div>
          <v-text-field
            v-model="phone" label="M-Pesa phone number" variant="outlined" prepend-inner-icon="mdi-cellphone"
            hint="You'll get a payment prompt on this phone" persistent-hint
          />
        </v-card-text>
        <v-card-text v-else class="text-center py-6">
          <v-progress-circular indeterminate color="success" size="56" />
          <div class="text-h6 mt-4">Check your phone</div>
          <div class="text-body-2 text-medium-emphasis">Enter your M-Pesa PIN to pay {{ money(sub.amount_due) }}.</div>
        </v-card-text>
        <v-card-actions class="justify-end">
          <v-btn variant="text" @click="stop(); dialog = false">{{ waiting ? 'Close' : 'Cancel' }}</v-btn>
          <v-btn v-if="!waiting" color="success" rounded="pill" :loading="paying" :disabled="!sub.property_count" @click="pay">Pay {{ money(sub.amount_due) }}</v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>

    <v-snackbar v-model="snack.show" :color="snack.color" timeout="3500">{{ snack.text }}</v-snackbar>
  </v-container>
</template>