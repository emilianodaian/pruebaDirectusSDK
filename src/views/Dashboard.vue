<template>
  <div class="dashboard">
    <header class="header">
      <h1>Dashboard</h1>
      <button @click="handleLogout">Cerrar sesión</button>
    </header>

    <section class="user-info" v-if="user">
      <h2>Bienvenido, {{ user.first_name }}</h2>
      <p>Email: {{ user.email }}</p>
    </section>

    <section class="data-section">
      <h2>Lista de Reportes</h2>

      <div v-if="loading">Cargando reportes...</div>
      <div v-if="error" class="error">{{ error }}</div>

      <ul v-if="reportes.length">
        <li v-for="item in reportes" :key="item.id">
          <strong>{{ item.titulo || 'Sin título' }}</strong>  
          <span>— {{ item.descripcion || 'Sin descripción' }}</span>
        </li>
      </ul>

      <p v-else-if="!loading && !error">No hay reportes disponibles.</p>
    </section>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { logout, getCurrentUser } from '../services/auth'
import { directus } from '../services/directus'

const router = useRouter()

// Estado
const user = ref(null)
const reportes = ref([])
const loading = ref(false)
const error = ref('')

// Cargar datos al montar el componente
onMounted(async () => {
  loading.value = true
  error.value = ''

  try {
    // Traer datos del usuario autenticado
    user.value = await getCurrentUser()

    // Traer datos de la colección "reportes"
    const response = await directus.items('reportes').readByQuery({
      sort: ['-date_created'],   // Ordenar del más reciente al más antiguo
      limit: 10                  // Máximo 10 resultados
    })

    reportes.value = response.data || []
  } catch (err) {
    console.error(err)
    error.value = 'No se pudieron cargar los datos. Verifica permisos y conexión.'
  } finally {
    loading.value = false
  }
})

// Cerrar sesión
const handleLogout = async () => {
  await logout()
  router.push({ name: 'Login' })
}
</script>

<style scoped>
.dashboard {
  max-width: 800px;
  margin: 40px auto;
  padding: 20px;
  background: #fafafa;
  border-radius: 8px;
}

.header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
}

.header h1 {
  margin: 0;
}

.header button {
  padding: 8px 16px;
  background: #42b983;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
}

.header button:hover {
  background: #36936d;
}

.user-info {
  margin-bottom: 30px;
  background: #eef6f3;
  padding: 15px;
  border-radius: 6px;
}

.data-section ul {
  list-style: none;
  padding: 0;
}

.data-section li {
  background: white;
  margin-bottom: 8px;
  padding: 10px;
  border-radius: 4px;
  border: 1px solid #ddd;
}

.error {
  color: red;
  margin-top: 10px;
}
</style>
