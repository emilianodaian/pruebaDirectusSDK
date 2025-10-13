<template>
  <HeaderPublico />
  <div class="container">
    <div class="login-box">
      <h2>Iniciar Sesión</h2>

      <form @submit.prevent="login">
        <input
          type="email"
          v-model="email"
          placeholder="Correo Electrónico"
          required
        />

        <input
          type="password"
          v-model="password"
          placeholder="Contraseña"
          required
        />

        <button type="submit" :disabled="loading">
          {{ loading ? 'Ingresando...' : 'Iniciar Sesión' }}
        </button>

        <div class="extra-options">
          <a href="#" class="forgot-link">¿Olvidaste tu contraseña?</a>
          <button
            type="button"
            class="register-button"
            @click="goToRegister"
          >
            Registrarse
          </button>
        </div>
      </form>

      <div v-if="error" class="error-message">{{ error }}</div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import HeaderPublico from '../components/HeaderPublico.vue'
import directus from '../services/directus' // 👈 asegúrate que el path sea correcto
import { useRouter } from 'vue-router'

const email = ref('')
const password = ref('')
const error = ref('')
const loading = ref(false)

const router = useRouter()

// 🔐 Login con el SDK simplificado
const login = async () => {
  error.value = ''
  loading.value = true

  try {
    // Llamada directa al SDK
    const response = await directus.login({
      email: email.value,
      password: password.value,
    })

    // Guardar token de acceso
    localStorage.setItem('directus_token', response.access_token)

    // Redirigir al Home
    router.push('/home')
  } catch (err) {
    console.error('❌ Error al iniciar sesión:', err)
    error.value = 'Credenciales inválidas o error en el servidor'
  } finally {
    loading.value = false
  }
}

// Navegar al registro
function goToRegister() {
  router.push('/registro')
}
</script>

<style scoped>
.container {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  background: linear-gradient(rgba(0, 0, 0, 0.4), rgba(0, 0, 0, 0.3)),
    url('/src/assets/trabajo.png') center/cover no-repeat;
  padding: 20px;
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
}

.login-box {
  width: 100%;
  max-width: 480px;
  background-color: #ffffff;
  padding: 40px;
  border-radius: 16px;
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.1);
  transition: all 0.3s ease-in-out;
}

.login-box:hover {
  transform: scale(1.01);
}

h2 {
  text-align: center;
  margin-bottom: 24px;
  color: #333;
}

form {
  display: flex;
  flex-direction: column;
}

input {
  width: 100%;
  padding: 10px 12px;
  border: 1px solid #ccc;
  border-radius: 8px;
  font-size: 1rem;
  margin-bottom: 18px;
  transition: border-color 0.2s ease-in-out;
}

input:focus {
  outline: none;
  border-color: #4caf50;
  box-shadow: 0 0 5px rgba(76, 175, 80, 0.3);
}

button {
  width: 100%;
  padding: 12px;
  background-color: #4caf50;
  border: none;
  color: white;
  font-size: 1rem;
  font-weight: 600;
  border-radius: 8px;
  cursor: pointer;
  transition: background-color 0.3s ease-in-out;
}

button:hover:not(:disabled) {
  background-color: #45a049;
}

button:disabled {
  background-color: #cccccc;
  cursor: not-allowed;
}

.error-message {
  margin-top: 1rem;
  text-align: center;
  color: #b71c1c;
  background-color: #ffebee;
  border: 1px solid #ef9a9a;
  padding: 12px;
  border-radius: 8px;
}

.extra-options {
  margin-top: 20px;
  text-align: center;
}

.forgot-link {
  display: block;
  margin-bottom: 12px;
  color: #0077cc;
  text-decoration: none;
  font-size: 0.9em;
}

.forgot-link:hover {
  text-decoration: underline;
}

.register-button {
  padding: 10px 15px;
  background-color: #3a71af;
  color: white;
  border: none;
  border-radius: 8px;
  font-size: 0.95em;
  cursor: pointer;
  transition: background 0.3s ease;
}

.register-button:hover {
  background-color: #336ea2;
}
</style>
