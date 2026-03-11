import { useState, useEffect } from 'react'
import { Search, Plus, AlertCircle, Loader } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { GroupCard } from '@/components/GroupCard'
import { GroupForm } from '@/components/GroupForm'
import { useStore } from '@/store'
import { productApi, groupApi } from '@/services/api'
import { Group } from '@/types'

export function Groups() {
  const { groups, setGroups, addGroup, updateGroup, deleteGroup, products, setProducts } = useStore()
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [editingGroup, setEditingGroup] = useState<Group | null>(null)
  const [searchTerm, setSearchTerm] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [isFetching, setIsFetching] = useState(groups.length === 0)
  const [error, setError] = useState<string | null>(null)

  // Buscar produtos e grupos no início
  useEffect(() => {
    const fetchData = async () => {
      try {
        setIsFetching(true)
        setError(null)
        const [groupsRes, productsRes] = await Promise.all([
          groupApi.getAll(),
          productApi.getAll(),
        ])

        if (groupsRes.success && groupsRes.data) {
          setGroups(groupsRes.data)
        }
        if (productsRes.success && productsRes.data) {
          setProducts(productsRes.data)
        }
      } catch (err) {
        setError('Erro ao carregar dados')
        console.error(err)
      } finally {
        setIsFetching(false)
      }
    }

    if (groups.length === 0) {
      fetchData()
    } else {
      setIsFetching(false)
    }
  }, [groups.length])

  const filteredGroups = groups.filter((group) =>
    group.name.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const handleOpenDialog = (group?: Group) => {
    if (group) {
      setEditingGroup(group)
    }
    setIsDialogOpen(true)
  }

  const handleCloseDialog = () => {
    setIsDialogOpen(false)
    setEditingGroup(null)
  }

  const syncProductsWithGroup = (groupId: string, productIds: string[]) => {
    setProducts(
      products.map((product) => {
        const shouldHaveGroup = productIds.includes(product.id)
        const hasGroup = product.groupIds.includes(groupId)

        if (shouldHaveGroup && !hasGroup) {
          return { ...product, groupIds: [...product.groupIds, groupId] }
        }
        if (!shouldHaveGroup && hasGroup) {
          return { ...product, groupIds: product.groupIds.filter((gid) => gid !== groupId) }
        }
        return product
      })
    )
  }

  const handleSubmit = async (data: Omit<Group, 'id' | 'createdAt' | 'updatedAt'>) => {
    setIsLoading(true)
    try {
      if (editingGroup) {
        const res = await groupApi.update(editingGroup.id, data)
        if (res.success && res.data) {
          updateGroup(editingGroup.id, res.data)
          syncProductsWithGroup(res.data.id, res.data.productIds)
        }
      } else {
        const res = await groupApi.create(data)
        if (res.success && res.data) {
          addGroup(res.data)
          syncProductsWithGroup(res.data.id, res.data.productIds)
        }
      }
      handleCloseDialog()
    } catch (err) {
      console.error(err)
    } finally {
      setIsLoading(false)
    }
  }

  const handleDelete = async (id: string) => {
    setIsLoading(true)
    try {
      const res = await groupApi.delete(id)
      if (res.success) {
        deleteGroup(id)
      }
    } catch (err) {
      console.error(err)
    } finally {
      setIsLoading(false)
    }
  }

  if (isFetching) {
    return (
      <div className="min-h-screen bg-[#0f0f1e] flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <Loader className="w-8 h-8 text-purple-500 animate-spin" />
          <p className="text-gray-400">Carregando grupos...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-[#0f0f1e] py-8">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-bold text-white mb-1">Grupos</h1>
            <p className="text-gray-400">Organize seus produtos em grupos</p>
          </div>

          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <Button onClick={() => handleOpenDialog()} className="gap-2 w-full sm:w-auto">
              <Plus size={20} />
              Novo Grupo
            </Button>

            <DialogContent>
              <DialogHeader>
                <DialogTitle className="text-white">
                  {editingGroup ? 'Editar Grupo' : 'Novo Grupo'}
                </DialogTitle>
              </DialogHeader>

              <GroupForm
                group={editingGroup || undefined}
                products={products}
                onSubmit={handleSubmit}
                isLoading={isLoading}
              />
            </DialogContent>
          </Dialog>
        </div>

        {/* Search */}
        <div className="relative mb-8">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={20} />
          <Input
            placeholder="Buscar por nome..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10"
          />
        </div>

        {/* Error */}
        {error && (
          <div className="mb-6 p-4 bg-red-900/20 border border-red-500/50 rounded-lg flex items-center gap-3 text-red-200">
            <AlertCircle size={20} />
            {error}
          </div>
        )}

        {/* Groups Grid */}
        {filteredGroups.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredGroups.map((group) => (
              <GroupCard
                key={group.id}
                group={group}
                products={products}
                onEdit={handleOpenDialog}
                onDelete={handleDelete}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <div className="w-16 h-16 rounded-full bg-purple-500/10 flex items-center justify-center mx-auto mb-4">
              <Search className="w-8 h-8 text-purple-500" />
            </div>
            <h3 className="text-xl font-semibold text-white mb-2">
              {searchTerm ? 'Nenhum grupo encontrado' : 'Nenhum grupo cadastrado'}
            </h3>
            <p className="text-gray-400 mb-6">
              {searchTerm ? 'Tente fazer uma nova busca' : 'Clique em "Novo Grupo" para começar'}
            </p>
            {!searchTerm && (
              <Button onClick={() => handleOpenDialog()} className="gap-2">
                <Plus size={20} />
                Criar Primeiro Grupo
              </Button>
            )}
          </div>
        )}
      </div>
    </div>
  )
}
