import api from './api'

// Login uses OAuth2 form-encoding (username = email).
export async function login(email, password) {
  const params = new URLSearchParams()
  params.append('username', email)
  params.append('password', password)
  const { data } = await api.post('/auth/login', params, {
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
  })
  return data // { access_token, token_type }
}

// Customer self-signup.
export async function register(payload) {
  const { data } = await api.post('/auth/register', payload)
  return data
}
