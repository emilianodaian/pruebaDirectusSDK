<template>
  <footer class="footer">
    <div class="footer-content">
      <div class="footer-left">
          <p><i class="fas fa-map-marker-alt"></i> Quiroga y Taboada 960</p>
          <p><i class="fas fa-map-marker-alt"></i> Nogoyá – Entre Ríos – CP: 3150</p>
          <p><i class="fas fa-envelope"></i> mesatrabajonogoya@gmail.com</p>
      </div>

      <div class="footer-right">
        <img src="/src/assets/ER_horizontal.png" alt="Gobierno de Entre Ríos" class="logo-er" />
      </div>
    </div>

    <div class="footer-divider"></div>

    <div class="footer-bottom">
      <div class="government-section">
        <div class="logo-text">ER</div>
        <div class="government-text">Secretaría <br>de Trabajo</div>
      </div>
      <div class="copyright">
        © 2025 Secretaría de Trabajo - Nogoyá. Todos los derechos reservados.
      </div>
    </div>
  </footer>
</template>

<style>
html, body, #app {
  height: 100%;
  margin: 0;
}

.app {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
}

.main-content {
  flex: 1; /* ocupa todo el espacio disponible */
}

.footer {
  background-color: #2c3e50;  
  color: #ecf0f1;
  padding: 1rem 1rem 1rem 1rem;
  font-family: 'Segoe UI', system-ui, -apple-system, sans-serif;

  
}

.footer-content {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  max-width: 1000px;
  margin: 0 auto;
}

.footer-left {
  flex: 1;
}

.footer-left p {
  text-align: start;
  margin:   1rem ;
  display: flex;
  align-items: center;
  transition: color 0.3s ease;
}

.footer-left p:hover {
  color: #74c0fc;
}

.footer-left i {
  color: #74c0fc;
  font-size: 1.1rem;
  width: 25px;
  margin-right: 1rem;
  text-align: center;
}

.footer-right {
  flex-shrink: 0;
}

.logo-er {
  height: 60px;
  object-fit: contain;
  margin-right: 20px;
  opacity: 0.9;
}

.footer-divider {
  height: 1px;
  background: linear-gradient(90deg, transparent, #34495e, transparent);
  margin: 1.5rem 0;
}

.footer-bottom {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 1rem;
  max-width: 1200px;
  margin: 0 auto;
  padding-top: 1rem;
  border-top: 1px solid #34495e;
}

.government-section {
  display: flex;
  align-items: center;
  gap: 0.8rem;
}

.logo-text {
  background: #ecf0f1;
  color: #2c3e50;
  padding: 0.4rem 0.8rem;
  border-radius: 0.3rem;
  font-weight: 700;
  font-size: 0.9rem;
  letter-spacing: 1px;
}

.government-text {
  font-size: 0.85rem;
  color: #95a5a6;
  font-weight: 500;
  line-height: 1.2;
}

.copyright {
  font-size: 0.85rem;
  color: #95a5a6;
  text-align: right;
}

/* Responsive */
@media (max-width: 768px) {
  .footer-content {
    flex-direction: column;
    gap: 1.5rem;
    text-align: center;
  }

  .footer-left {
    width: 100%;
  }

  .footer-left p {
    justify-content: center;
  }

  .footer-bottom {
    flex-direction: column;
    text-align: center;
  }

  .copyright {
    text-align: center;
  }

  .logo-er {
    margin-right: 0;
  }
}
</style>