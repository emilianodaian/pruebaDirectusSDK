<template>
  <div>
    <h1>Bienvenido</h1>
    <button @click="logout">Cerrar sesión</button>
  </div>
</template>

<script setup>
import directus from '../services/directus';
import { useRouter } from 'vue-router';

const router = useRouter();

const logout = async () => {
  try {
    await directus.logout();
  } catch (err) {
    console.error(err);
  } finally {
    localStorage.removeItem('directus_token');
    router.push('/login');
  }
};
</script>
