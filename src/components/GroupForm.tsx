import { useEffect, useRef, useState } from 'react'
import { Group, Product } from '@/types'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'

interface GroupFormProps {
  group?: Group
  products: Product[]
  onSubmit: (data: Omit<Group, 'id' | 'createdAt' | 'updatedAt'>) => void
  isLoading?: boolean
}

export function GroupForm({ group, products, onSubmit, isLoading = false }: GroupFormProps) {
  const [formData, setFormData] = useState({
    name: group?.name || '',
    productIds: group?.productIds || [],
  })
  const hasSubmittedRef = useRef(false)

  useEffect(() => {
    if (group) {
      const currentProductIds = products
        .filter((product) => product.groupIds.includes(group.id))
        .map((product) => product.id)

      setFormData({
        name: group.name,
        productIds: currentProductIds,
      })
    } else {
      setFormData({
        name: '',
        productIds: [],
      })
    }
  }, [group, products])

  useEffect(() => {
    if (!isLoading) {
      hasSubmittedRef.current = false
    }
  }, [isLoading])

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleProductToggle = (productId: string) => {
    setFormData((prev) => ({
      ...prev,
      productIds: prev.productIds.includes(productId)
        ? prev.productIds.filter((id) => id !== productId)
        : [...prev.productIds, productId],
    }))
  }

  const handleSubmit = () => {
    if (isLoading || hasSubmittedRef.current) return

    if (!formData.name.trim()) {
      alert('Por favor, preencha o nome do grupo')
      return
    }

    hasSubmittedRef.current = true
    onSubmit(formData)
  }

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <Label htmlFor="name" className="text-white">Nome do Grupo</Label>
        <Input
          id="name"
          name="name"
          value={formData.name}
          onChange={handleChange}
          placeholder="Ex: Periféricos"
          disabled={isLoading}
        />
      </div>

      {products.length > 0 && (
        <div className="space-y-3">
          <Label className="text-white">Produtos</Label>
          <div className="space-y-2 bg-[#0f0f1e]/50 p-3 rounded-md border border-purple-500/20 max-h-52 overflow-y-auto">
            {products.map((product) => (
              <label
                key={product.id}
                className="flex items-center gap-2 cursor-pointer hover:bg-purple-500/10 p-2 rounded transition-colors"
              >
                <input
                  type="checkbox"
                  checked={formData.productIds.includes(product.id)}
                  onChange={() => handleProductToggle(product.id)}
                  disabled={isLoading}
                  className="w-4 h-4 accent-purple-500 cursor-pointer"
                />
                <span className="text-sm text-gray-300 truncate">{product.name}</span>
              </label>
            ))}
          </div>
        </div>
      )}

      <div className="flex gap-2 pt-4">
        <Button
          onClick={handleSubmit}
          disabled={isLoading}
          className="flex-1"
        >
          {isLoading ? 'Salvando...' : 'Salvar Grupo'}
        </Button>
      </div>
    </div>
  )
}
