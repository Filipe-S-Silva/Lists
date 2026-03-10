import { useState } from 'react'
import { Group } from '@/types'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'

interface GroupFormProps {
  group?: Group
  onSubmit: (data: Omit<Group, 'id' | 'createdAt' | 'updatedAt'>) => void
  isLoading?: boolean
}

export function GroupForm({ group, onSubmit, isLoading = false }: GroupFormProps) {
  const [formData, setFormData] = useState({
    name: group?.name || '',
    productIds: group?.productIds || [],
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = () => {
    if (!formData.name.trim()) {
      alert('Por favor, preencha o nome do grupo')
      return
    }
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
