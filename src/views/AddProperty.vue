<script setup>
import { reactive, ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import api from '../services/api'

const router = useRouter()
const loading = ref(false)
const error = ref('')
const images = ref([])

const propertyTypes = [
  'Apartment',
  'House',
  'Bedsitter',
  'Maisonette',
  'Villa',
  'Land',
  'Commercial',
  'Airbnb'
]

const form = reactive({
  title: '',
  description: '',
  property_type: '',
  listing_type: 'rent',
  price: '',
  deposit_amount: '',
  rent_due_day: 1,
  county: '',
  city: '',
  address: '',
  bedrooms: 1,
  bathrooms: 1,
  size: '',
  furnished: 'no',
  availability_status: 'available'
})

const isAirbnb = computed(() => form.property_type === 'Airbnb')
const isRent = computed(() => form.listing_type === 'rent' && !isAirbnb.value)

const priceLabel = computed(() => {
  if (isAirbnb.value) return 'Price per Night (KSh)'
  return form.listing_type === 'rent' ? 'Monthly Rent (KSh)' : 'Sale Price (KSh)'
})

function handleImages(files) {
  images.value = Array.isArray(files) ? files : files ? [files] : []
}

async function submitProperty() {
  error.value = ''

  if (
    !form.title ||
    !form.description ||
    !form.property_type ||
    !form.county ||
    !form.city ||
    !form.address ||
    !form.price
  ) {
    error.value = 'Please fill in the name, description, type, county, town, address and price.'
    return
  }

  loading.value = true

  try {
    const data = new FormData()

    Object.entries(form).forEach(([key, value]) => {
      // Airbnb stays have no deposit or monthly rent due day
      if (isAirbnb.value && ['deposit_amount', 'rent_due_day'].includes(key)) return
      if (value === '' || value === null || value === undefined) return
      data.append(key, value)
    })

    // Airbnb stays are always listings for rent (per night)
    if (isAirbnb.value) data.set('listing_type', 'rent')

    images.value.forEach(image => data.append('images[]', image))

    await api.post('/my-properties', data)

    router.push('/landlord')
  } catch (err) {
    console.error(err)
    const errs = err.response?.data?.errors
    error.value = errs
      ? Object.values(errs).flat().join(' ')
      : err.response?.data?.message || 'Could not save property. Check your details.'
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <v-container class="py-8" style="max-width: 1000px">
    <v-btn variant="text" prepend-icon="mdi-arrow-left" to="/landlord" class="mb-4">
      Back to Dashboard
    </v-btn>

    <h1 class="text-h4 font-weight-bold mb-2">Add a Property</h1>
    <p class="text-grey mb-6">
      Enter the details of the property or Airbnb stay you want to list on HavenFinds.
    </p>

    <v-alert v-if="error" type="error" class="mb-5">
      {{ error }}
    </v-alert>

    <v-card color="grey-darken-4" rounded="lg" class="pa-5">
      <v-form @submit.prevent="submitProperty">

        <h2 class="text-h6 mb-4">Property Information</h2>

        <v-text-field
          v-model="form.title"
          label="Property Name"
          placeholder="e.g. Modern Apartment"
        />

        <v-textarea
          v-model="form.description"
          label="Property Description"
          rows="3"
        />

        <v-row>
          <v-col cols="12" md="6">
            <v-select
              v-model="form.property_type"
              label="Property Type"
              :items="propertyTypes"
            />
          </v-col>

          <v-col cols="12" md="6">
            <v-select
              v-model="form.listing_type"
              label="Listing Type"
              :disabled="isAirbnb"
              :items="[
                { title: 'For Rent', value: 'rent' },
                { title: 'For Sale', value: 'sale' }
              ]"
            />
          </v-col>
        </v-row>

        <v-row>
          <v-col cols="12" md="6">
            <v-text-field
              v-model="form.county"
              label="County"
              placeholder="e.g. Nairobi"
            />
          </v-col>

          <v-col cols="12" md="6">
            <v-text-field
              v-model="form.city"
              label="Town / Area"
              placeholder="e.g. Kilimani"
            />
          </v-col>
        </v-row>

        <v-text-field v-model="form.address" label="Full Property Address" />

        <v-row>
          <v-col cols="12" md="6">
            <v-text-field
              v-model.number="form.bedrooms"
              label="Number of Bedrooms"
              type="number"
              min="0"
            />
          </v-col>

          <v-col cols="12" md="6">
            <v-text-field
              v-model.number="form.bathrooms"
              label="Number of Bathrooms"
              type="number"
              min="0"
            />
          </v-col>
        </v-row>

        <v-row>
          <v-col cols="12" md="6">
            <v-text-field
              v-model="form.size"
              label="Property Size (e.g. 120 sqm)"
            />
          </v-col>

          <v-col cols="12" md="6">
            <v-select
              v-model="form.furnished"
              label="Furnished?"
              :items="[
                { title: 'Yes', value: 'yes' },
                { title: 'No', value: 'no' }
              ]"
            />
          </v-col>
        </v-row>

        <v-divider class="my-6" />

        <h2 class="text-h6 mb-4">Pricing and Rental Details</h2>

        <v-text-field
          v-model.number="form.price"
          :label="priceLabel"
          type="number"
          min="0"
        />

        <v-row v-if="isRent">
          <v-col cols="12" md="6">
            <v-text-field
              v-model.number="form.deposit_amount"
              label="Security Deposit (KSh)"
              type="number"
              min="0"
            />
          </v-col>

          <v-col cols="12" md="6">
            <v-text-field
              v-model.number="form.rent_due_day"
              label="Rent Due Day of Month"
              type="number"
              min="1"
              max="31"
            />
          </v-col>
        </v-row>

        <v-select
          v-model="form.availability_status"
          label="Property Availability"
          :items="[
            { title: 'Available', value: 'available' },
            { title: 'Occupied', value: 'occupied' },
            { title: 'Under Maintenance', value: 'maintenance' }
          ]"
        />

        <v-divider class="my-6" />

        <h2 class="text-h6 mb-4">Property Photographs</h2>

        <v-file-input
          label="Upload Property Images"
          accept="image/*"
          multiple
          prepend-icon="mdi-camera"
          show-size
          @update:model-value="handleImages"
        />

        <v-btn
          type="submit"
          color="brown-darken-2"
          block
          size="large"
          class="mt-5"
          :loading="loading"
        >
          Save Property
        </v-btn>

      </v-form>
    </v-card>
  </v-container>
</template>