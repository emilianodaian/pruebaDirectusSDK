<template>
  <header class="header-privado">
    <!-- Logo y título -->
    <div class="brand-section">
      <router-link to="/home" class="logo-link">
        <img src="/src/assets/Logosinfondo.png" alt="Gobierno de Entre Ríos" class="logo" />
      </router-link>
    </div>

    <!-- Barra de búsqueda -->
    <div class="search-section">
      <div class="search-bar">
        <i class="fas fa-search search-icon"></i>
        <input 
          type="text" 
          placeholder="Buscar ofertas laborales, empresas, ubicaciones..." 
          class="search-input"
          v-model="searchQuery"
          @keyup.enter="handleSearch"
        />
        <button class="search-btn" @click="handleSearch" title="Buscar">
          <i class="fas fa-arrow-right"></i>
        </button>
      </div>
    </div>

    <!-- Acciones del usuario -->
    <div class="user-section">
      <nav class="quick-nav">
        <router-link to="/propuestas" class="nav-item" title="Ver ofertas">
          <i class="fas fa-briefcase"></i>
          <span>Ofertas</span>
        </router-link>
        <router-link to="/cv" class="nav-item" title="Mi CV">
          <i class="fas fa-file-alt"></i>
          <span>Mi CV</span>
        </router-link>
      </nav>

      <div class="user-actions">
        <!-- Toggle de tema 
        <button @click="themeStore.toggleTema()" class="theme-toggle" :title="themeStore.modoOscuro ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro'">
          <i :class="themeStore.modoOscuro ? 'fas fa-sun' : 'fas fa-moon'"></i>
        </button> -->

        <div class="notification-wrapper">
          <i class="fas fa-bell notification-icon" title="Notificaciones" @click="toggleNotifications"></i>
          <span class="notification-badge" v-if="notificationCount > 0">{{ notificationCount }}</span>
        </div>
        
        <div class="user-menu" @click="toggleUserMenu">
          <img src="/src/assets/usuario.jpg" alt="Perfil de usuario" class="user-avatar" />
          <span class="user-name">{{ userName }}</span>
          <i class="fas fa-chevron-down dropdown-arrow"></i>
        </div>

        <!-- Dropdown del usuario -->
        <div class="user-dropdown" v-if="showUserMenu">
          <router-link to="/perfil" class="dropdown-item">
            <i class="fas fa-user"></i>
            Mi Perfil
          </router-link>
          <router-link to="/configuracion" class="dropdown-item">
            <i class="fas fa-cog"></i>
            Configuración
          </router-link>
          <router-link to="/propuestas" class="dropdown-item">
            <i class="fas fa-clipboard-list"></i>
            Mis Postulaciones
          </router-link>
          <div class="dropdown-divider"></div>
          <router-link to="/login" class="dropdown-item logout-btn" @click="handleLogout">
            <i class="fas fa-sign-out-alt"></i>
            Cerrar Sesión
          </router-link>
        </div>
      </div>
    </div>
  </header>
</template>

<script setup>
import { ref, onMounted } from 'vue'




// Estados reactivos
const searchQuery = ref('')
const showUserMenu = ref(false)
const notificationCount = ref(3) // Ejemplo
const userName = ref('') // Valor por defecto

// Función para obtener los datos del usuario desde localStorage
const loadUserData = () => {
  try {
    const userData = localStorage.getItem('User')
    if (userData) {
      const user = JSON.parse(userData)
      // Usar el nombre completo que se guardó en el login, o construirlo si es necesario
          userName.value = user.nombre || 
                     (user.userName && user.UserApe ? `${user.userName} ${user.UserApe}` : '') ||
                     user.userName || 
                     user.UserApe || 
                     user.userEmail || 
                     ''
    }
  } catch (error) {
    console.error('Error al cargar datos del usuario:', error)
    userName.value = 'Usuario'
  }
}

// Cargar datos del usuario al montar el componente
onMounted(() => {
  loadUserData()
})

// Métodos
const handleSearch = () => {
  if (searchQuery.value.trim()) {
    // Lógica de búsqueda
    console.log('Buscando:', searchQuery.value)
    // Aquí implementarías la navegación o emisión de eventos
  }
}

const toggleUserMenu = () => {
  showUserMenu.value = !showUserMenu.value
}

const toggleNotifications = () => {
  // Lógica para mostrar notificaciones
  console.log('Mostrar notificaciones')
}

const handleLogout = () => {
  // Limpiar localStorage al cerrar sesión
  localStorage.removeItem('user')
  localStorage.removeItem('token')
 
  // Lógica de cierre de sesión
  console.log('Cerrando sesión...')
}

// Cerrar dropdown al hacer click fuera
document.addEventListener('click', (e) => {
  if (!e.target.closest('.user-menu') && !e.target.closest('.user-dropdown')) {
    showUserMenu.value = false
  }
})
</script>

<style scoped>
@import url('https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css');

.header-privado {
  display: flex;
  justify-content: space-between;
  align-items: center;
  background: #2c7e30ca;
  padding: 16px 32px;
  border-bottom: 1px solid #e9ecef;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
  position: relative;
  min-height: 80px;
  transition: all 0.3s ease;
}

/* Sección de marca */
.brand-section {
  display: flex;
  align-items: center;
  gap: 16px;
  min-width: 280px;
}

.logo-link {
  display: flex;
  align-items: center;
  text-decoration: none;
}

.logo {
  height: 56px;
  width: auto;
  object-fit: contain;
  filter: drop-shadow(0 2px 4px rgba(0, 0, 0, 0.1));
  transition: filter 0.3s ease;
}

.brand-text {
  display: flex;
  flex-direction: column;
}

.brand-title {
  font-size: 20px;
  font-weight: 600;
  color: #2c3e50;
  margin: 0;
  line-height: 1.2;
  transition: color 0.3s ease;
}

.brand-subtitle {
  font-size: 12px;
  color: #6c757d;
  font-weight: 400;
  margin-top: 2px;
  transition: color 0.3s ease;
}

/* Sección de búsqueda */
.search-section {
  flex: 1;
  display: flex;
  justify-content: center;
  max-width: 500px;
  margin: 0 40px;
}

.search-bar {
  position: relative;
  width: 100%;
  display: flex;
  align-items: center;
  background: white;
  border: 2px solid #e9ecef;
  border-radius: 25px;
  transition: all 0.3s ease;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
}

.search-bar:focus-within {
  border-color: #007bff;
  box-shadow: 0 4px 16px rgba(0, 123, 255, 0.15);
}

.search-icon {
  position: absolute;
  left: 16px;
  color: #6c757d;
  font-size: 16px;
  z-index: 2;
  transition: color 0.3s ease;
}

.search-input {
  flex: 1;
  padding: 12px 50px 12px 48px;
  border: none;
  border-radius: 25px;
  font-size: 14px;
  outline: none;
  background: transparent;
  color: #495057;
  transition: color 0.3s ease;
}

.search-input::placeholder {
  color: #adb5bd;
}

.search-btn {
  position: absolute;
  right: 4px;
  background: #007bff;
  border: none;
  border-radius: 50%;
  width: 36px;
  height: 36px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  cursor: pointer;
  transition: all 0.3s ease;
}

.search-btn:hover {
  background: #0056b3;
  transform: scale(1.05);
}

/* Sección de usuario */
.user-section {
  display: flex;
  align-items: center;
  gap: 24px;
  position: relative;
}

.quick-nav {
  display: flex;
  gap: 16px;
}

.nav-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-decoration: none;
  color: #e5e8eb;
  font-size: 12px;
  padding: 8px 12px;
  border-radius: 8px;
  transition: all 0.3s ease;
  min-width: 60px;
}

.nav-item:hover {
  color: #ebf0ed;
  background: rgba(0, 123, 255, 0.1);
}

.nav-item i {
  font-size: 16px;
  margin-bottom: 4px;
}

.nav-item.router-link-active {
  color: #007bff;
  background: rgba(0, 123, 255, 0.1);
}

.user-actions {
  display: flex;
  align-items: center;
  gap: 20px;
}

/* Toggle de tema */
.theme-toggle {
  background: none;
  border: 1px solid #e9ecef;
  border-radius: 50%;
  width: 40px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.3s ease;
  color: #6c757d;
}

.theme-toggle:hover {
  border-color: #007bff;
  color: #007bff;
  background: rgba(0, 123, 255, 0.1);
}

.theme-toggle i {
  font-size: 16px;
}

.notification-wrapper {
  position: relative;
  cursor: pointer;
}

.notification-icon {
  font-size: 20px;
  color: #6c757d;
  transition: color 0.3s ease;
}

.notification-icon:hover {
  color: #007bff;
}

.notification-badge {
  position: absolute;
  top: -6px;
  right: -6px;
  background: #dc3545;
  color: white;
  border-radius: 50%;
  width: 18px;
  height: 18px;
  font-size: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 600;
}

.user-menu {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px 12px;
  border-radius: 25px;
  cursor: pointer;
  transition: all 0.3s ease;
  background: rgba(0, 123, 255, 0.05);
  border: 1px solid rgba(0, 123, 255, 0.1);
}

.user-menu:hover {
  background: rgba(0, 123, 255, 0.1);
  border-color: rgba(0, 123, 255, 0.2);
}

.user-avatar {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  object-fit: cover;
  border: 2px solid #007bff;
}

.user-name {
  font-size: 14px;
  font-weight: 500;
  color: #495057;
  max-width: 120px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  transition: color 0.3s ease;
}

.dropdown-arrow {
  font-size: 12px;
  color: #6c757d;
  transition: transform 0.3s ease, color 0.3s ease;
}

.user-menu:hover .dropdown-arrow {
  transform: rotate(180deg);
}

.user-dropdown {
  position: absolute;
  top: 100%;
  right: 0;
  background: white;
  border: 1px solid #e9ecef;
  border-radius: 12px;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.15);
  min-width: 200px;
  z-index: 1000;
  margin-top: 8px;
  overflow: hidden;
  transition: all 0.3s ease;
}

.dropdown-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 16px;
  text-decoration: none;
  color: #495057;
  font-size: 14px;
  border: none;
  background: none;
  width: 100%;
  cursor: pointer;
  transition: all 0.3s ease;
}

.dropdown-item:hover {
  background: #f8f9fa;
  color: #007bff;
}

.dropdown-item i {
  font-size: 16px;
  width: 16px;
}

.dropdown-divider {
  height: 1px;
  background: #e9ecef;
  margin: 4px 0;
  transition: background 0.3s ease;
}

.logout-btn {
  color: #dc3545 !important;
}

.logout-btn:hover {
  background: rgba(220, 53, 69, 0.1) !important;
}

/* Responsive */
@media (max-width: 768px) {
  .header-privado {
    padding: 12px 16px;
    flex-wrap: wrap;
    gap: 16px;
  }
  
  .brand-text {
    display: none;
  }
  
  .search-section {
    order: 3;
    width: 100%;
    margin: 0;
  }
  
  .quick-nav {
    display: none;
  }
  
  .user-name {
    display: none;
  }

  .theme-toggle {
    width: 36px;
    height: 36px;
  }
}

@media (max-width: 480px) {
  .brand-section {
    min-width: auto;
  }
  
  .search-input {
    font-size: 16px; /* Evita zoom en iOS */
  }
}
</style>