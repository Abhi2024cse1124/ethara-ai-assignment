import api from './api'

export const getAll = async () => (await api.get('/customers')).data
export const get = async (id) => (await api.get(`/customers/${id}`)).data
export const me = async () => (await api.get('/customers/me')).data
export const remove = async (id) => (await api.delete(`/customers/${id}`)).data
