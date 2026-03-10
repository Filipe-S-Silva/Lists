import { Link, useLocation } from 'react-router-dom'
import { Package, Layers, Home } from 'lucide-react'
import { cn } from '@/utils/cn'

export function Header() {
  const location = useLocation()

  const isActive = (path: string) => location.pathname === path

  return (
    <header className="sticky top-0 z-40 border-b border-purple-500/20 bg-[#0f0f1e]/95 backdrop-blur supports-[backdrop-filter]:bg-[#0f0f1e]/60">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-3 hover:opacity-80 transition-opacity">
          <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
            <Package className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-lg font-bold gradient-text">System</h1>
            <p className="text-xs text-gray-400">Product Manager</p>
          </div>
        </Link>

        <nav className="flex gap-2">
          <Link
            to="/"
            className={cn(
              'flex items-center gap-2 px-4 py-2 rounded-lg transition-all duration-300 text-sm font-medium',
              isActive('/')
                ? 'bg-gradient-to-r from-blue-500/30 to-purple-600/30 text-white border border-purple-500/50'
                : 'text-gray-400 hover:text-white hover:bg-purple-500/10'
            )}
          >
            <Home size={18} />
            <span className="hidden sm:inline">Home</span>
          </Link>

          <Link
            to="/products"
            className={cn(
              'flex items-center gap-2 px-4 py-2 rounded-lg transition-all duration-300 text-sm font-medium',
              isActive('/products')
                ? 'bg-gradient-to-r from-blue-500/30 to-purple-600/30 text-white border border-purple-500/50'
                : 'text-gray-400 hover:text-white hover:bg-purple-500/10'
            )}
          >
            <Package size={18} />
            <span className="hidden sm:inline">Produtos</span>
          </Link>

          <Link
            to="/groups"
            className={cn(
              'flex items-center gap-2 px-4 py-2 rounded-lg transition-all duration-300 text-sm font-medium',
              isActive('/groups')
                ? 'bg-gradient-to-r from-blue-500/30 to-purple-600/30 text-white border border-purple-500/50'
                : 'text-gray-400 hover:text-white hover:bg-purple-500/10'
            )}
          >
            <Layers size={18} />
            <span className="hidden sm:inline">Grupos</span>
          </Link>
        </nav>
      </div>
    </header>
  )
}
