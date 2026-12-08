
import api from './api'
import { ref } from 'vue'

export const authState = ref(!!localStorage.getItem('authToken'))

class TokenService {

  get authState() {
    return authState
  }

  setToken(token) {
    localStorage.setItem('authToken', token)
    authState.value = true
  }

  setUser(user) {
    localStorage.setItem('user', JSON.stringify(user))
  }

  setAbilities(abilities) {
    localStorage.setItem('abilities', JSON.stringify(abilities || []))
  }

  getToken() {
    return localStorage.getItem('authToken')
  }

  getUser() {
    try {
      return JSON.parse(localStorage.getItem('user')) || null
    } catch {
      return null
    }
  }

  getAbilities() {
    try {
      return JSON.parse(localStorage.getItem('abilities')) || []
    } catch {
      return []
    }
  }

  isAuthenticated() {
    return !!this.getToken()
  }

  removeToken() {
    localStorage.removeItem('authToken')
    localStorage.removeItem('user')
    localStorage.removeItem('abilities')
    authState.value = false
  }

  hasRole(roles) {
    const userRoles = this.getUser()?.roles || []
    const requiredRoles = Array.isArray(roles) ? roles : [roles]

    return requiredRoles.some(role =>
      userRoles.some(userRole =>
        userRole.toLowerCase() === role.toLowerCase()
      )
    )
  }

  async loadUserInfo() {
    try {
     const response = await api.get('/me')

      if (response.data.user) {
        this.setUser(response.data.user)
        return response.data.user
      }

      return null
    } catch (error) {
      console.error('Failed to load user information:', error)
      return null
    }
  }
}

export default new TokenService()
