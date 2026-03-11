import { useEffect, useRef, useState } from 'react'
import { Product, Group } from '@/types'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'

interface ProductFormProps {
  product?: Product
  groups: Group[]
  onSubmit: (data: Omit<Product, 'id' | 'createdAt' | 'updatedAt'>) => void
  isLoading?: boolean
}

export function ProductForm({ product, groups, onSubmit, isLoading = false }: ProductFormProps) {
  const [formData, setFormData] = useState({
    name: product?.name || '',
    code: product?.code || '',
    observation: product?.observation || '',
    groupIds: product?.groupIds || [],
  })
  const hasSubmittedRef = useRef(false)

  useEffect(() => {
    if (!isLoading) {
      hasSubmittedRef.current = false
    }
  }, [isLoading])

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleGroupToggle = (groupId: string) => {
    setFormData((prev) => ({
      ...prev,
      groupIds: prev.groupIds.includes(groupId)
        ? prev.groupIds.filter((id) => id !== groupId)
        : [...prev.groupIds, groupId],
    }))
  }

  const handleSubmit = () => {
    if (isLoading || hasSubmittedRef.current) return

    if (!formData.name.trim() || !formData.code.trim()) {
      alert('Por favor, preencha nome e código do produto')
      return
    }

    hasSubmittedRef.current = true
    onSubmit(formData)
  }

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <Label htmlFor="name" className="text-white">Nome do Produto</Label>
        <Input
          id="name"
          name="name"
          value={formData.name}
          onChange={handleChange}
          placeholder="Ex: Notebook Dell"
          disabled={isLoading}
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="code" className="text-white">Código</Label>
        <Input
          id="code"
          name="code"
          value={formData.code}
          onChange={handleChange}
          placeholder="Ex: NB-DELL-001"
          disabled={isLoading}
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="observation" className="text-white">Observação</Label>
        <textarea
          id="observation"
          name="observation"
          value={formData.observation}
          onChange={handleChange}
          placeholder="Adicionar notas sobre o produto..."
          className="flex min-h-24 w-full rounded-md border border-purple-500/30 bg-[#1a1a2e] px-3 py-2 text-sm text-white placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent disabled:cursor-not-allowed disabled:opacity-50 transition-colors resize-none"
          disabled={isLoading}
        />
      </div>

      {groups.length > 0 && (
        <div className="space-y-3">
          <Label className="text-white">Grupos</Label>
          <div className="space-y-2 bg-[#0f0f1e]/50 p-3 rounded-md border border-purple-500/20">
            {groups.map((group) => (
              <label key={group.id} className="flex items-center gap-2 cursor-pointer hover:bg-purple-500/10 p-2 rounded transition-colors">
                <input
                  type="checkbox"
                  checked={formData.groupIds.includes(group.id)}
                  onChange={() => handleGroupToggle(group.id)}
                  disabled={isLoading}
                  className="w-4 h-4 accent-purple-500 cursor-pointer"
                />
                <span className="text-sm text-gray-300">{group.name}</span>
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
          {isLoading ? 'Salvando...' : 'Salvar Produto'}
        </Button>
      </div>
    </div>
  )
}
