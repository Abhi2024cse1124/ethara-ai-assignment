// Turns a FastAPI/Axios error into a readable message.
// FastAPI returns { detail: "..." } for handled errors and
// { detail: [{ msg, loc }, ...] } for 422 validation errors.
export function getErrorMessage(error) {
  const detail = error?.response?.data?.detail
  if (!detail) return error?.message || 'Something went wrong'
  if (typeof detail === 'string') return detail
  if (Array.isArray(detail)) return detail.map((d) => d.msg).join(', ')
  return 'Something went wrong'
}
