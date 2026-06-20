import api from './api'

export const getAll = async () => (await api.get('/products')).data
export const get = async (id) => (await api.get(`/products/${id}`)).data
export const create = async (data) => (await api.post('/products', data)).data
export const update = async (id, data) => (await api.put(`/products/${id}`, data)).data
export const remove = async (id) => (await api.delete(`/products/${id}`)).data
