# 📦 Sistema de Gestão de Produtos

Um sistema moderno e intuitivo para gerenciar produtos e grupos, construído com Vite, React, Tailwind CSS e ShadcnUI.

## ✨ Características

- **CRUD Completo** - Criar, ler, atualizar e deletar produtos e grupos
- **Sistema de Grupos** - Organize produtos em múltiplos grupos ou sem grupo
- **Busca Inteligente** - Pesquise por nome ou código de produto
- **Interface Moderna** - Design dark e futurista com tons de preto, azul e roxo
- **Responsiva** - Funciona perfeitamente em desktop, tablet e mobile
- **Mock API** - Dados fictícios para visualização completa da implementação

## 🚀 Como Começar

### Pré-requisitos

- Node.js 16.x ou superior
- npm ou yarn

### Instalação

```bash
# Instalar dependências
npm install

# Iniciar servidor de desenvolvimento
npm run dev

# Build para produção
npm run build

# Visualizar build
npm run preview
```

A aplicação estará disponível em `http://localhost:3000`

## 📁 Estrutura do Projeto

```
src/
├── components/          # Componentes reutilizáveis
│   ├── ui/             # Componentes base (Button, Input, Dialog, etc.)
│   ├── Header.tsx      # Navegação principal
│   ├── ProductCard.tsx # Card de produto
│   ├── GroupCard.tsx   # Card de grupo
│   ├── ProductForm.tsx # Formulário de produto
│   └── GroupForm.tsx   # Formulário de grupo
├── pages/              # Páginas da aplicação
│   ├── Home.tsx        # Página inicial
│   ├── Products.tsx    # Gerenciamento de produtos
│   └── Groups.tsx      # Gerenciamento de grupos
├── services/
│   └── api.ts          # Serviços API com mocks
├── store/
│   └── index.ts        # Estado global (Zustand)
├── types/
│   └── index.ts        # Definições de tipos TypeScript
├── utils/
│   └── cn.ts           # Utilidades CSS
├── App.tsx             # Componente raiz
├── main.tsx            # Ponto de entrada
└── index.css           # Estilos globais
```

## 🎨 Paleta de Cores

- **Background**: `#0f0f1e` (Preto profundo)
- **Cards**: `#1a1a2e` (Preto ligeiramente mais claro)
- **Azul**: `#3b82f6` (Azul vibrante)
- **Roxo**: `#8b5cf6` (Roxo vibrante)
- **Roxo Escuro**: `#6d28d9`

## 📊 Modelos de Dados

### Produto
```typescript
interface Product {
  id: string
  name: string          // Nome do produto
  code: string          // Código único
  observation: string   // Observações
  groupIds: string[]    // IDs dos grupos associados
  createdAt: Date
  updatedAt: Date
}
```

### Grupo
```typescript
interface Group {
  id: string
  name: string          // Nome do grupo
  productIds: string[]  // IDs dos produtos
  createdAt: Date
  updatedAt: Date
}
```

## 🔄 Fluxo de Dados

O estado global é gerenciado com **Zustand**, proporcionando:
- State management simples e reativo
- Ações para adicionar, atualizar e deletar produtos/grupos
- Sincronização automática com as mudanças

## 🔌 Integração com API

Os serviços API estão preparados em `src/services/api.ts`:

```typescript
// Produtos
productApi.getAll()
productApi.getById(id)
productApi.create(data)
productApi.update(id, data)
productApi.delete(id)

// Grupos
groupApi.getAll()
groupApi.getById(id)
groupApi.create(data)
groupApi.update(id, data)
groupApi.delete(id)
```

### Para usar com API real:

Substitua os mocks em `src/services/api.ts` pelas chamadas HTTP reais:

```typescript
export const productApi = {
  async getAll(): Promise<ApiResponse<Product[]>> {
    const response = await fetch('API_URL/products')
    return response.json()
  }
  // ... resto dos métodos
}
```

## 📱 Páginas

### Home
- Apresentação do sistema
- Destaques das funcionalidades
- Links de acesso rápido para produtos e grupos

### Produtos
- Lista de todos os produtos
- Busca por nome ou código
- Criar novo produto
- Editar produto existente
- Deletar produto
- Visualizar grupos associados

### Grupos
- Lista de todos os grupos
- Busca por nome
- Criar novo grupo
- Editar grupo existente
- Deletar grupo
- Visualizar produtos associados

## 🛠️ Tecnologias

- **React 18.2** - Biblioteca UI
- **Vite 5** - Bundler e dev server
- **TypeScript** - Type safety
- **Tailwind CSS 3.4** - Utility-first CSS
- **React Router 6** - Roteamento
- **ShadcnUI** - Componentes de UI
- **Zustand 4.4** - State management
- **Lucide React** - Ícones
- **Radix UI** - Componentes acessíveis

## 🎯 Funcionalidades Implementadas

✅ Página inicial de apresentação  
✅ CRUD completo de produtos  
✅ CRUD completo de grupos  
✅ Busca de produtos por nome e código  
✅ Busca de grupos por nome  
✅ Associação de produtos a múltiplos grupos  
✅ Interface responsiva  
✅ Dark mode com tons de preto, azul e roxo  
✅ Mocks fictícios para visualização  
✅ Estrutura preparada para integração com API real  

## 📝 Desenvolvimento

O projeto está pronto para ser expandido com:
- Integração com API real
- Autenticação de usuários
- Paginação de listas
- Filtros avançados
- Exportação de dados
- Modo offline com LocalStorage

## 📄 Licença

Este projeto é de código aberto e disponível para uso livre.

---

**Desenvolvido com ❤️ para gestão moderna de produtos**