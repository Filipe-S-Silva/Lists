import { useState, useEffect } from 'react'
import { Search, Plus, AlertCircle, Loader } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { ProductCard } from '@/components/ProductCard'
import { ProductForm } from '@/components/ProductForm'
import { useStore } from '@/store'
import { productApi, groupApi } from '@/services/api'
import { Product } from '@/types'

export function Products() {
  const { products, setProducts, addProduct, updateProduct, deleteProduct, groups, setGroups } = useStore()
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [editingProduct, setEditingProduct] = useState<Product | null>(null)
  const [searchTerm, setSearchTerm] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [isFetching, setIsFetching] = useState(products.length === 0)
  const [error, setError] = useState<string | null>(null)

  // Buscar produtos e grupos no início
  useEffect(() => {
    const fetchData = async () => {
      try {
        setIsFetching(true)
        setError(null)
        const [productsRes, groupsRes] = await Promise.all([
          productApi.getAll(),
          groupApi.getAll(),
        ])

        if (productsRes.success && productsRes.data) {
          setProducts(productsRes.data)
        }
        if (groupsRes.success && groupsRes.data) {
          setGroups(groupsRes.data)
        }
      } catch (err) {
        setError('Erro ao carregar dados')
        console.error(err)
      } finally {
        setIsFetching(false)
      }
    }

    if (products.length === 0) {
      fetchData()
    } else {
      setIsFetching(false)
    }
  }, [products.length])

  const filteredProducts = products.filter(
    (product) =>
      product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.code.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const handleOpenDialog = (product?: Product) => {
    if (product) {
      setEditingProduct(product)
    }
    setIsDialogOpen(true)
  }

  const handleCloseDialog = () => {
    setIsDialogOpen(false)
    setEditingProduct(null)
  }

  const handleSubmit = async (data: Omit<Product, 'id' | 'createdAt' | 'updatedAt'>) => {
    setIsLoading(true)
    try {
      if (editingProduct) {
        const res = await productApi.update(editingProduct.id, data)
        if (res.success && res.data) {
          updateProduct(editingProduct.id, res.data)
        }
      } else {
        const res = await productApi.create(data)
        if (res.success && res.data) {
          addProduct(res.data)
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
      const res = await productApi.delete(id)
      if (res.success) {
        deleteProduct(id)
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
          <p className="text-gray-400">Carregando produtos...</p>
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
            <h1 className="text-3xl font-bold text-white mb-1">Produtos</h1>
            <p className="text-gray-400">Gerencie seus produtos com facilidade</p>
          </div>

          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <Button onClick={() => handleOpenDialog()} className="gap-2 w-full sm:w-auto">
              <Plus size={20} />
              Novo Produto
            </Button>

            <DialogContent>
              <DialogHeader>
                <DialogTitle className="text-white">
                  {editingProduct ? 'Editar Produto' : 'Novo Produto'}
                </DialogTitle>
              </DialogHeader>

              <ProductForm
                product={editingProduct || undefined}
                groups={groups}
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
            placeholder="Buscar por nome ou código..."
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

        {/* Products Grid */}
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                groups={groups}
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
              {searchTerm ? 'Nenhum produto encontrado' : 'Nenhum produto cadastrado'}
            </h3>
            <p className="text-gray-400 mb-6">
              {searchTerm ? 'Tente fazer uma nova busca' : 'Clique em "Novo Produto" para começar'}
            </p>
            {!searchTerm && (
              <Button onClick={() => handleOpenDialog()} className="gap-2">
                <Plus size={20} />
                Criar Primeiro Produto
              </Button>
            )}
          </div>
        )}
      </div>
    </div>
  )
}
