import { Product, Group } from '@/types'
import { Button } from '@/components/ui/button'
import { Edit, Trash2, Tag } from 'lucide-react'

interface ProductCardProps {
  product: Product
  groups: Group[]
  onEdit: (product: Product) => void
  onDelete: (id: string) => void
}

export function ProductCard({ product, groups, onEdit, onDelete }: ProductCardProps) {
  const productGroups = groups.filter((g) => product.groupIds.includes(g.id))

  return (
    <div className="card-glass rounded-lg p-4 hover:border-purple-500/50 transition-all duration-300 hover:shadow-lg hover:shadow-purple-500/20">
      <div className="space-y-3">
        <div>
          <h3 className="text-lg font-semibold text-white mb-1">{product.name}</h3>
          <p className="text-sm text-purple-400 font-mono">{product.code}</p>
        </div>

        {product.observation && (
          <p className="text-sm text-gray-400 line-clamp-2">{product.observation}</p>
        )}

        {productGroups.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {productGroups.map((group) => (
              <span
                key={group.id}
                className="inline-flex items-center gap-1 px-2 py-1 bg-purple-500/20 text-purple-300 text-xs rounded-full border border-purple-500/30"
              >
                <Tag size={12} />
                {group.name}
              </span>
            ))}
          </div>
        )}

        <div className="flex gap-2 pt-2">
          <Button
            size="sm"
            variant="secondary"
            onClick={() => onEdit(product)}
            className="flex-1 gap-2"
          >
            <Edit size={16} />
            Editar
          </Button>
          <Button
            size="sm"
            variant="destructive"
            onClick={() => {
              if (confirm('Tem certeza que deseja deletar este produto?')) {
                onDelete(product.id)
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
