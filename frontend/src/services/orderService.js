import api from './api'

export const getAll = async () => (await api.get('/orders')).data
export const get = async (id) => (await api.get(`/orders/${id}`)).data
// Backend takes items only; the customer is derived from the auth token.
export const create = async (items) => (await api.post('/orders', { items })).data
export const remove = async (id) => (await api.delete(`/orders/${id}`)).data
