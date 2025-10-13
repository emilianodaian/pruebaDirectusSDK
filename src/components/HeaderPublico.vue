<template>
  <header class="main-header">
    <div class="main-header-content">
      <div class="logo-section">
        <div class="logo-item">
          <router-link to="/" class="logo-link">
          <img src="/src/assets/Logosinfondo.png" alt="Gobierno de Entre Ríos" class="logo-img" />
         </router-link>
          <div class="logo-text">
            <span class="logo-title">Secretaría de Trabajo</span>
            <span class="logo-subtitle">Nogoyá</span>
          </div>
        </div>
        
        <div class="divider"></div>
        
        <div class="platform-info">
          <div class="platform-logo">ER</div>
          <div class="platform-text">
            <span class="platform-title">Conectar Trabajo</span>
            <span class="platform-subtitle">Gobierno de Entre Ríos</span>
          </div>
        </div>
      </div>

      <nav class="nav-section">
        <router-link to="/login" class="btn btn-secondary">
          <i class="fas fa-sign-in-alt"></i>
          Iniciar Sesión
        </router-link>
        <router-link to="/registro" class="btn btn-primary">
          <i class="fas fa-user-plus"></i>
          Registrarse
        </router-link>
      </nav>
    </div>
    
    <div class="tagline">
      Conectando talentos locales con oportunidades laborales en Nogoyá
    </div>
  </header>
</template>

<script setup>
// No se necesita JS adicional
</script>

<style scoped>
@import url('https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css');

.main-header {
  font-family: 'Segoe UI', system-ui, -apple-system, sans-serif;
  background: linear-gradient(135deg, #ffffff 0%, #f8fafc 100%);
  border-bottom: 1px solid #e2e8f0;
  box-shadow: 0 2px 20px rgba(0, 0, 0, 0.08);
  position: sticky;
  top: 0;
  z-index: 1000;
}

.main-header-content {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 24px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 80px;
}

.logo-section {
  display: flex;
  align-items: center;
  gap: 20px;
}

.logo-item,
.platform-info {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px 0px;
  border-radius: 12px;
  transition: all 0.3s ease;
}

.logo-item:hover,
.platform-info:hover {
  background: rgba(124, 179, 66, 0.05);
  transform: translateY(-1px);
}

.logo-img {
  width: 100px;
  height: 48px;
  object-fit: contain;
  border-radius: 8px;
}

.platform-logo {
  width: 48px;
  height: 48px;
  background: linear-gradient(135deg, #7cb342, #689f38);
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-weight: bold;
  font-size: 18px;
  box-shadow: 0 4px 12px rgba(124, 179, 66, 0.3);
}

.logo-text,
.platform-text {
  display: flex;
  flex-direction: column;
}

.logo-title,
.platform-title {
  font-size: 16px;
  font-weight: 700;
  color: #1e293b;
  line-height: 1.2;
}

.logo-subtitle,
.platform-subtitle {
  font-size: 12px;
  color: #64748b;
  font-weight: 500;
}

.divider {
  width: 1px;
  height: 40px;
  background: linear-gradient(to bottom, transparent, #e2e8f0, transparent);
}

.nav-section {
  display: flex;
  align-items: center;
  gap: 16px;
}

.btn {
  padding: 12px 24px;
  border-radius: 12px;
  font-weight: 600;
  font-size: 14px;
  text-decoration: none;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  transition: all 0.3s ease;
  border: none;
  cursor: pointer;
  position: relative;
  overflow: hidden;
}

.btn::before {
  content: '';
  position: absolute;
  top: 0;
  left: -100%;
  width: 100%;
  height: 100%;
  background: linear-gradient(90deg, transparent, rgba(255,255,255,0.2), transparent);
  transition: left 0.5s;
}

.btn:hover::before {
  left: 100%;
}

.btn-secondary {
  background: #f8fafc;
  color: #475569;
  border: 2px solid #e2e8f0;
}

.btn-secondary:hover {
  background: #f1f5f9;
  border-color: #7cb342;
  color: #689f38;
  transform: translateY(-2px);
  box-shadow: 0 8px 25px rgba(124, 179, 66, 0.15);
}

.btn-primary {
  background: linear-gradient(135deg, #7cb342, #689f38);
  color: white;
  border: 2px solid transparent;
  box-shadow: 0 4px 15px rgba(124, 179, 66, 0.3);
}

.btn-primary:hover {
  background: linear-gradient(135deg, #689f38, #558b2f);
  transform: translateY(-2px);
  box-shadow: 0 8px 25px rgba(124, 179, 66, 0.4);
}

.tagline {
  background: linear-gradient(90deg, #f8fafc, #e2e8f0, #f8fafc);
  padding: 8px 0;
  text-align: center;
  font-size: 13px;
  color: #64748b;
  font-weight: 500;
}

/* Responsive */
@media (max-width: 768px) {
  .main-header-content {
    padding: 0 16px;
    height: 70px;
  }

  .logo-section {
    gap: 12px;
  }

  .logo-text,
  .platform-text {
    display: none;
  }

  .divider {
    display: none;
  }

  .btn {
    padding: 10px 16px;
    font-size: 13px;
  }

  .nav-section {
    gap: 12px;
  }

  .tagline {
    font-size: 12px;
    padding: 6px 0;
  }
}

@media (max-width: 480px) {
  .logo-section {
    gap: 8px;
  }

  .logo-img,
  .platform-logo {
    width: 40px;
    height: 40px;
    font-size: 16px;
  }

  .btn {
    padding: 8px 12px;
    font-size: 12px;
  }

  .btn i {
    display: none;
  }
}
</style>