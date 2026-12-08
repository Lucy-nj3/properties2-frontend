
import { createRouter, createWebHistory } from 'vue-router'
import LoginPage from '../views/LoginPage.vue'
import SignUp from '../views/Signup.vue'
import WelcomePage from '../views/WelcomePage.vue'
import PropertiesPage from '../views/PropertiesPage.vue'
import AboutView from '../views/AboutView.vue'
import LandlordDashboard from '@/views/LandlordDashboard.vue'
import TokenService from '../services/tokenService.js'
import OwnerRegistration from '../views/OwnerRegistration.vue'
import PropertiesDetails from '@/views/PropertiesDetails.vue'
import HomeView from '../views/HomeView.vue'
import AddProperty from '../views/AddProperty.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),

  routes: [
    {
      path: '/',
      name: 'home',
      redirect: () => {
        return TokenService.isAuthenticated()
          ? '/properties'
          : '/login'
      },
    },

    {
      path: '/login',
      name: 'LoginPage',
      component: LoginPage,
      meta: { guestOnly: true },
    },

    {
      path: '/sign-up',
      name: 'SignUp',
      component: SignUp,
      meta: { guestOnly: true },
    },
    {
  path: '/',
  name: 'home',
  component: HomeView,
},
    {
      path: '/about',
      name: 'About',
      component: AboutView,
    },

    {
      path: '/properties',
      name: 'Properties',
      component: PropertiesPage,
    },

    {
      path: '/landlord',
      name: 'LandlordDashboard',
      component: LandlordDashboard,
      meta: { requiresAuth: true },
    },

    {
  path: '/landlord/add-property',
  name: 'AddProperty',
  component: AddProperty,
  meta: { requiresAuth: true }
},

    {
      path: '/owner-registration',
      name: 'ownerRegistration',
      component: OwnerRegistration,
      meta: { requiresAuth: true },
    },

   {
  path: '/properties/:id',
  name: 'PropertyDetails',
  component: PropertiesDetails,
},
{
  path: '/add-property',
  name: 'AddProperty',
  component: AddProperty,
  meta: { requiresAuth: true }
},

    {
      path: '/welcome',
      name: 'Welcome',
      component: WelcomePage,
      meta: { requiresAuth: true },
    },
  ],
})

// Navigation guard
router.beforeEach((to) => {
  const loggedIn = TokenService.isAuthenticated()

  // Prevent guests from accessing protected pages
  if (to.meta.requiresAuth && !loggedIn) {
    return {
      name: 'LoginPage',
      query: { redirect: to.fullPath },
    }
  }

  // Prevent logged-in users from returning to login/register
  if (to.meta.guestOnly && loggedIn) {
    return '/properties'
  }

  return true
})

export default router
