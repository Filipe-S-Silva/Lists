import { Link } from 'react-router-dom'
import { Package, Layers, Search, Plus } from 'lucide-react'
import { Button } from '@/components/ui/button'

export function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-[#0f0f1e] via-[#1a1a2e] to-[#0f0f1e] relative overflow-hidden">
      {/* Efeito de fundo */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-purple-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-72 h-72 bg-blue-500/10 rounded-full blur-3xl animate-pulse animation-delay-2000"></div>
      </div>

      <div className="relative z-10 container mx-auto px-4 py-20 flex flex-col items-center justify-center min-h-[calc(100vh-64px)]">
        {/* Hero Section */}
        <div className="text-center space-y-6 max-w-2xl animate-fade-in">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-gradient-to-br from-blue-500 to-purple-600 mb-4 mx-auto animate-bounce">
            <Package className="w-10 h-10 text-white" />
          </div>

          <h1 className="text-5xl md:text-6xl font-bold">
            <span className="gradient-text">Sistema de Gestão</span>
            <br />
            <span className="text-white">de Produtos</span>
          </h1>

          <p className="text-lg text-gray-400 leading-relaxed">
            Organize seus produtos em grupos, pesquise rapidamente e gerencie tudo com uma interface moderna e intuitiva.
          </p>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 py-8">
            <div className="card-glass rounded-lg p-4">
              <div className="text-2xl font-bold gradient-text">∞</div>
              <div className="text-xs text-gray-400 mt-1">Produtos</div>
            </div>
            <div className="card-glass rounded-lg p-4">
              <div className="text-2xl font-bold gradient-text">∞</div>
              <div className="text-xs text-gray-400 mt-1">Grupos</div>
            </div>
            <div className="card-glass rounded-lg p-4 col-span-2 md:col-span-1">
              <div className="text-2xl font-bold gradient-text">✓</div>
              <div className="text-xs text-gray-400 mt-1">CRUD Completo</div>
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-8">
            <Link to="/products" className="flex-1 sm:flex-none">
              <Button size="lg" className="w-full gap-2">
                <Package size={20} />
                Gerenciar Produtos
              </Button>
            </Link>
            <Link to="/groups" className="flex-1 sm:flex-none">
              <Button size="lg" variant="outline" className="w-full gap-2">
                <Layers size={20} />
                Gerenciar Grupos
              </Button>
            </Link>
          </div>
        </div>

        {/* Features */}
        <div className="grid md:grid-cols-3 gap-6 max-w-4xl mt-20 w-full">
          <div className="card-glass rounded-lg p-6 text-center hover:border-purple-500/50 transition-all">
            <Search className="w-10 h-10 text-blue-400 mx-auto mb-3" />
            <h3 className="font-semibold text-white mb-2">Busca Rápida</h3>
            <p className="text-sm text-gray-400">Pesquise por nome ou código do produto em segundos</p>
          </div>

          <div className="card-glass rounded-lg p-6 text-center hover:border-purple-500/50 transition-all">
            <Package className="w-10 h-10 text-purple-400 mx-auto mb-3" />
            <h3 className="font-semibold text-white mb-2">Produtos Flexíveis</h3>
            <p className="text-sm text-gray-400">Organize produtos em múltiplos grupos ou sem grupo</p>
          </div>

          <div className="card-glass rounded-lg p-6 text-center hover:border-purple-500/50 transition-all">
            <Plus className="w-10 h-10 text-blue-400 mx-auto mb-3" />
            <h3 className="font-semibold text-white mb-2">CRUD Completo</h3>
            <p className="text-sm text-gray-400">Criar, ler, atualizar e deletar com facilidade</p>
          </div>
        </div>
      </div>
    </div>
  )
}
