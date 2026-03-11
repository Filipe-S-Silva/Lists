import { Group, Product } from '@/types'
import { Button } from '@/components/ui/button'
import { Edit, Trash2, Package } from 'lucide-react'

interface GroupCardProps {
  group: Group
  products: Product[]
  onEdit: (group: Group) => void
  onDelete: (id: string) => void
}

export function GroupCard({ group, products, onEdit, onDelete }: GroupCardProps) {
  const groupProducts = products.filter((p) => p.groupIds.includes(group.id))

  const productIdsInStore = groupProducts.map((p) => p.id)
  const missingInGroup = productIdsInStore.filter((id) => !group.productIds.includes(id))
  const missingInProduct = group.productIds.filter((id) => !productIdsInStore.includes(id))
  const isInconsistent = missingInGroup.length > 0 || missingInProduct.length > 0

  return (
    <div className="card-glass rounded-lg p-4 hover:border-purple-500/50 transition-all duration-300 hover:shadow-lg hover:shadow-purple-500/20">
      <div className="space-y-3">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h3 className="text-lg font-semibold text-white mb-1">{group.name}</h3>
            <p className="text-sm text-gray-400">{groupProducts.length} produto(s)</p>
          </div>
          {isInconsistent && (
            <span className="text-xs font-semibold text-yellow-200 bg-yellow-500/20 px-2 py-1 rounded-full border border-yellow-400/40">
              Inconsistência
            </span>
          )}
        </div>

        {groupProducts.length > 0 && (
          <div className="space-y-2 bg-[#0f0f1e]/50 p-3 rounded-md border border-purple-500/20 max-h-32 overflow-y-auto">
            {groupProducts.map((product) => (
              <div key={product.id} className="flex items-center gap-2 text-sm">
                <Package size={14} className="text-blue-400 flex-shrink-0" />
                <div className="min-w-0">
                  <p className="text-gray-300 truncate">{product.name}</p>
                  <p className="text-xs text-gray-500 font-mono">{product.code}</p>
                </div>
              </div>
            ))}
          </div>
        )}

        <div className="flex gap-2 pt-2">
          <Button
            size="sm"
            variant="secondary"
            onClick={() => onEdit(group)}
            className="flex-1 gap-2"
          >
            <Edit size={16} />
            Editar
          </Button>
          <Button
            size="sm"
            variant="destructive"
            onClick={() => {
              if (confirm('Tem certeza que deseja deletar este grupo?')) {
                onDelete(group.id)
              }
            }}
            className="flex-1 gap-2"
          >
            <Trash2 size={16} />
            Deletar
          </Button>
        </div>
      </div>
    </div>
  )
}
