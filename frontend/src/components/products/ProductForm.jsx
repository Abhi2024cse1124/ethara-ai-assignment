import { useForm } from 'react-hook-form'
import Input from '../ui/Input'
import Button from '../ui/Button'

export default function ProductForm({ initial, onSubmit, onCancel, submitting }) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues: initial || { name: '', sku: '', price: '', quantity_in_stock: '' },
  })

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <Input
        label="Product Name"
        placeholder="e.g. Wireless Mouse"
        error={errors.name?.message}
        {...register('name', { required: 'Name is required' })}
      />
      <Input
        label="SKU / Code"
        placeholder="e.g. WM-001"
        error={errors.sku?.message}
        {...register('sku', { required: 'SKU is required' })}
      />
      <div className="grid grid-cols-2 gap-4">
        <Input
          label="Price"
          type="number"
          step="0.01"
          placeholder="0.00"
          error={errors.price?.message}
          {...register('price', {
            required: 'Price is required',
            valueAsNumber: true,
            validate: (v) => v > 0 || 'Price must be greater than 0',
          })}
        />
        <Input
          label="Stock Quantity"
          type="number"
          placeholder="0"
          error={errors.quantity_in_stock?.message}
          {...register('quantity_in_stock', {
            required: 'Quantity is required',
            valueAsNumber: true,
            validate: (v) =>
              (Number.isInteger(v) && v >= 0) || 'Must be a non-negative whole number',
          })}
        />
      </div>
      <div className="flex justify-end gap-2 pt-2">
        <Button type="button" variant="secondary" onClick={onCancel}>
          Cancel
        </Button>
        <Button type="submit" disabled={submitting}>
          {initial ? 'Update' : 'Create'} Product
        </Button>
      </div>
    </form>
  )
}
