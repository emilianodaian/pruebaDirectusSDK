
import { directus } from './directus'

export async function login(email, password) {
  // Hace login con email y password
  await directus.auth.login({ email, password })

  // Retorna el token de acceso actual
  return directus.auth.token
}

export async function logout() {
  await directus.auth.logout()
}

export async function getCurrentUser() {
  // Recupera el usuario autenticado
  return await directus.users.me.read()
}

export function getToken() {
  return directus.auth.token
}
