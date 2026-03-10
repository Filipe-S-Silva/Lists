# 💡 Dicas de Desenvolvimento

## Estrutura de Pasta Recomendada para Expansão

```
src/
├── components/
│   ├── ui/                  # Componentes base reutilizáveis
│   ├── shared/              # Componentes compartilhados
│   └── features/            # Componentes específicos de funcionalidades
├── hooks/                   # Custom React hooks
├── pages/                   # Páginas da aplicação
├── services/                # Chamadas de API
├── store/                   # State management
├── types/                   # Tipos TypeScript
├── utils/                   # Utilitários
├── styles/                  # Estilos globais
└── config/                  # Configurações
```

## Custom Hooks Úteis

### Hook para Fetch com Loading

```typescript
// src/hooks/useFetch.ts
import { useState, useEffect } from 'react'

export function useFetch<T>(url: string) {
  const [data, setData] = useState<T | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true)
      try {
        const response = await fetch(url)
        if (!response.ok) throw new Error(`Error: ${response.status}`)
        const result = await response.json()
        setData(result.data)
        setError(null)
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Unknown error')
      } finally {
        setLoading(false)
      }
    }

    fetchData()
  }, [url])

  return { data, loading, error }
}
```

### Hook para Debounce de Busca

```typescript
// src/hooks/useDebounce.ts
import { useState, useEffect } from 'react'

export function useDebounce<T>(value: T, delay: number = 500): T {
  const [debouncedValue, setDebouncedValue] = useState<T>(value)

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedValue(value)
    }, delay)

    return () => clearTimeout(handler)
  }, [value, delay])

  return debouncedValue
}
```

## Componentes Úteis para Adicionar

### Pagination

```typescript
// src/components/ui/pagination.tsx
import { Button } from '@/components/ui/button'
import { ChevronLeft, ChevronRight } from 'lucide-react'

interface PaginationProps {
  currentPage: number
  totalPages: number
  onPageChange: (page: number) => void
}

export function Pagination({ currentPage, totalPages, onPageChange }: PaginationProps) {
  return (
    <div className="flex items-center justify-between">
      <Button
        variant="outline"
        size="sm"
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 1}
      >
        <ChevronLeft size={16} /> Anterior
      </Button>

      <span className="text-sm text-gray-400">
        Página {currentPage} de {totalPages}
      </span>

      <Button
        variant="outline"
        size="sm"
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
      >
        Próximo <ChevronRight size={16} />
      </Button>
    </div>
  )
}
```

### Modal de Confirmação

```typescript
// src/components/ConfirmDialog.tsx
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'

interface ConfirmDialogProps {
  isOpen: boolean
  title: string
  description: string
  onConfirm: () => void
  onCancel: () => void
  isLoading?: boolean
  isDangerous?: boolean
}

export function ConfirmDialog({
  isOpen,
  title,
  description,
  onConfirm,
  onCancel,
  isLoading = false,
  isDangerous = false,
}: ConfirmDialogProps) {
  return (
    <Dialog open={isOpen} onOpenChange={onCancel}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle className="text-white">{title}</DialogTitle>
          <DialogDescription className="text-gray-400">{description}</DialogDescription>
        </DialogHeader>

        <DialogFooter>
          <Button variant="outline" onClick={onCancel} disabled={isLoading}>
            Cancelar
          </Button>
          <Button
            variant={isDangerous ? "destructive" : "default"}
            onClick={onConfirm}
            disabled={isLoading}
          >
            {isLoading ? 'Confirmando...' : 'Confirmar'}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
```

## Melhorias de Performance

### 1. Memoização de Componentes

```typescript
import { memo } from 'react'
import { ProductCard } from '@/components/ProductCard'

export const MemoizedProductCard = memo(ProductCard, (prev, next) => {
  return prev.product.id === next.product.id && 
         prev.product.updatedAt === next.product.updatedAt
})
```

### 2. Lazy Loading de Rotas

```typescript
import { lazy, Suspense } from 'react'
import { Loader } from 'lucide-react'

const Home = lazy(() => import('@/pages/Home'))
const Products = lazy(() => import('@/pages/Products'))
const Groups = lazy(() => import('@/pages/Groups'))

export function App() {
  return (
    <Suspense fallback={<LoadingSpinner />}>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/products" element={<Products />} />
        <Route path="/groups" element={<Groups />} />
      </Routes>
    </Suspense>
  )
}

function LoadingSpinner() {
  return (
    <div className="flex items-center justify-center min-h-screen">
      <Loader className="w-8 h-8 animate-spin" />
    </div>
  )
}
```

### 3. Code Splitting com Vite

```typescript
// Já configurado no vite.config.ts
// Apenas certifique-se de usar dynamic imports
const module = await import('./path/to/module')
```

## Boas Práticas

### 1. Tratamento de Erros Consistente

```typescript
// src/utils/errorHandler.ts
export function getErrorMessage(error: unknown): string {
  if (error instanceof Error) {
    return error.message
  }
  if (typeof error === 'string') {
    return error
  }
  return 'Um erro inesperado ocorreu'
}
```

### 2. Type Safety

Sempre use tipos para props, especialmente em componentes reutilizáveis:

```typescript
interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'default' | 'outline' | 'ghost'
  size?: 'sm' | 'md' | 'lg'
  isLoading?: boolean
  children: React.ReactNode
}

export function Button({ variant = 'default', size = 'md', ...props }: ButtonProps) {
  // ...
}
```

### 3. Constantes Centralizadas

```typescript
// src/config/constants.ts
export const API_CONFIG = {
  BASE_URL: import.meta.env.VITE_API_URL || 'http://localhost:3000/api',
  TIMEOUT: 30000,
  RETRY_ATTEMPTS: 3,
}

export const PAGINATION = {
  DEFAULT_PAGE_SIZE: 10,
  MAX_PAGE_SIZE: 100,
}
```

### 4. Logging Estruturado

```typescript
// src/utils/logger.ts
export const logger = {
  info: (message: string, data?: unknown) => {
    console.log(`[INFO] ${message}`, data)
  },
  error: (message: string, error?: unknown) => {
    console.error(`[ERROR] ${message}`, error)
  },
  warn: (message: string, data?: unknown) => {
    console.warn(`[WARN] ${message}`, data)
  },
}
```

## Testes

### Estrutura de Testes

```
src/
├── __tests__/
│   ├── components/
│   ├── hooks/
│   ├── services/
│   └── utils/
└── ...
```

### Exemplo com Vitest

```typescript
// src/__tests__/utils/cn.test.ts
import { describe, it, expect } from 'vitest'
import { cn } from '@/utils/cn'

describe('cn', () => {
  it('should merge class names', () => {
    expect(cn('px-2', 'px-4')).toBe('px-4')
  })

  it('should handle conditional classes', () => {
    expect(cn('px-2', true && 'py-2', false && 'py-4')).toBe('px-2 py-2')
  })
})
```

## Variáveis de Ambiente

```env
# .env.development
VITE_API_URL=http://localhost:3001/api
VITE_DEBUG=true

# .env.production
VITE_API_URL=https://api.producao.com
VITE_DEBUG=false
```

## Commands Úteis

```bash
# Desenvolvimento
npm run dev

# Build
npm run build

# Prévia do build
npm run preview

# Linting
npm run lint

# Testes
npm run test

# Testes com coverage
npm run test:coverage
```

## Recursos Úteis

- 📚 [React Documentation](https://react.dev)
- 📦 [Vite Documentation](https://vitejs.dev)
- 🎨 [Tailwind CSS](https://tailwindcss.com)
- 🧩 [Radix UI](https://www.radix-ui.com)
- 🎯 [Zustand](https://zustand-demo.vercel.app)
- 🛣️ [React Router](https://reactrouter.com)

---

**Mantenha o código limpo, bem tipado e bem testado!**
