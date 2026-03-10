# 🔌 Guia de Integração com API

Este documento descreve como integrar o sistema de gestão de produtos com uma API real.

## 📝 Estrutura Esperada da API

### Endpoints de Produtos

#### GET /api/products
Retorna todos os produtos da aplicação.

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": "1",
      "name": "Notebook Dell",
      "code": "NB-DELL-001",
      "observation": "Notebook de alta performance",
      "groupIds": ["1", "2"],
      "createdAt": "2024-01-01T00:00:00Z",
      "updatedAt": "2024-01-01T00:00:00Z"
    }
  ]
}
```

#### GET /api/products/:id
Retorna um produto específico pelo ID.

#### POST /api/products
Cria um novo produto.

**Request Body:**
```json
{
  "name": "Notebook Dell",
  "code": "NB-DELL-001",
  "observation": "Notebook de alta performance",
  "groupIds": ["1", "2"]
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "123",
    "name": "Notebook Dell",
    "code": "NB-DELL-001",
    "observation": "Notebook de alta performance",
    "groupIds": ["1", "2"],
    "createdAt": "2024-01-01T00:00:00Z",
    "updatedAt": "2024-01-01T00:00:00Z"
  },
  "message": "Produto criado com sucesso"
}
```

#### PUT /api/products/:id
Atualiza um produto existente.

**Request Body:**
```json
{
  "name": "Notebook Dell Atualizado",
  "code": "NB-DELL-002",
  "observation": "Descrição atualizada",
  "groupIds": ["1"]
}
```

#### DELETE /api/products/:id
Deleta um produto.

**Response:**
```json
{
  "success": true,
  "message": "Produto deletado com sucesso"
}
```

### Endpoints de Grupos

#### GET /api/groups
Retorna todos os grupos.

#### GET /api/groups/:id
Retorna um grupo específico.

#### POST /api/groups
Cria um novo grupo.

**Request Body:**
```json
{
  "name": "Periféricos",
  "productIds": ["1", "2", "3"]
}
```

#### PUT /api/groups/:id
Atualiza um grupo existente.

#### DELETE /api/groups/:id
Deleta um grupo.

## 🔄 Como Substituir os Mocks

### 1. Configurar variáveis de ambiente

Crie um arquivo `.env`:

```env
VITE_API_URL=https://sua-api.com/api
VITE_API_TIMEOUT=30000
```

### 2. Atualizar o serviço de API

Edite `src/services/api.ts`:

```typescript
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000/api'
const API_TIMEOUT = import.meta.env.VITE_API_TIMEOUT || 30000

// Product API
export const productApi = {
  async getAll(): Promise<ApiResponse<Product[]>> {
    try {
      const response = await fetch(`${API_URL}/products`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          // Adicione autenticação se necessário
          // 'Authorization': `Bearer ${token}`
        },
      })
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`)
      }
      
      return await response.json()
    } catch (error) {
      console.error('Error fetching products:', error)
      throw error
    }
  },

  async getById(id: string): Promise<ApiResponse<Product>> {
    const response = await fetch(`${API_URL}/products/${id}`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
    })
    return response.json()
  },

  async create(product: Omit<Product, 'id' | 'createdAt' | 'updatedAt'>): Promise<ApiResponse<Product>> {
    const response = await fetch(`${API_URL}/products`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(product),
    })
    return response.json()
  },

  async update(id: string, updates: Partial<Product>): Promise<ApiResponse<Product>> {
    const response = await fetch(`${API_URL}/products/${id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(updates),
    })
    return response.json()
  },

  async delete(id: string): Promise<ApiResponse<void>> {
    const response = await fetch(`${API_URL}/products/${id}`, {
      method: 'DELETE',
      headers: {
        'Content-Type': 'application/json',
      },
    })
    return response.json()
  },
}

// Group API (similar pattern)
export const groupApi = {
  async getAll(): Promise<ApiResponse<Group[]>> {
    const response = await fetch(`${API_URL}/groups`)
    return response.json()
  },

  async getById(id: string): Promise<ApiResponse<Group>> {
    const response = await fetch(`${API_URL}/groups/${id}`)
    return response.json()
  },

  async create(group: Omit<Group, 'id' | 'createdAt' | 'updatedAt'>): Promise<ApiResponse<Group>> {
    const response = await fetch(`${API_URL}/groups`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(group),
    })
    return response.json()
  },

  async update(id: string, updates: Partial<Group>): Promise<ApiResponse<Group>> {
    const response = await fetch(`${API_URL}/groups/${id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(updates),
    })
    return response.json()
  },

  async delete(id: string): Promise<ApiResponse<void>> {
    const response = await fetch(`${API_URL}/groups/${id}`, {
      method: 'DELETE',
    })
    return response.json()
  },
}
```

## 🔐 Autenticação

Se sua API utiliza autenticação:

```typescript
// Crie um arquivo src/services/auth.ts
export function getAuthToken(): string | null {
  return localStorage.getItem('auth_token')
}

// Em src/services/api.ts, adicione o token aos headers
const headers = {
  'Content-Type': 'application/json',
}

const token = getAuthToken()
if (token) {
  headers['Authorization'] = `Bearer ${token}`
}

const response = await fetch(url, {
  method: 'GET',
  headers,
})
```

## 🛡️ Tratamento de Erros

Implemente tratamento robusto de erros:

```typescript
interface ErrorResponse {
  success: false
  error: string
  code?: string
}

async function handleApiError(response: Response): Promise<never> {
  const data = await response.json()
  const error = new Error(data.error || 'Erro desconhecido')
  ;(error as any).status = response.status
  ;(error as any).code = data.code
  throw error
}

export const productApi = {
  async getAll(): Promise<ApiResponse<Product[]>> {
    try {
      const response = await fetch(`${API_URL}/products`)
      
      if (!response.ok) {
        await handleApiError(response)
      }
      
      return await response.json()
    } catch (error) {
      console.error('Error fetching products:', error)
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Erro ao carregar produtos',
      }
    }
  },
  // ... outros métodos
}
```

## 🧪 Testando a Integração

1. **Verifique as variáveis de ambiente:**
   ```bash
   echo $VITE_API_URL
   ```

2. **Teste um endpoint diretamente:**
   ```bash
   curl -X GET http://sua-api.com/api/products
   ```

3. **Verifique o browser console** para mensagens de erro de rede

4. **Use DevTools Network tab** para inspecionar requisições

## 📊 Exemplo com Express.js (Backend)

Se você está criando o backend em Express.js:

```typescript
import express from 'express'
import cors from 'cors'

const app = express()

app.use(cors())
app.use(express.json())

// Products routes
app.get('/api/products', (req, res) => {
  // Buscar do banco de dados
  res.json({ success: true, data: products })
})

app.post('/api/products', (req, res) => {
  // Criar novo produto
  const newProduct = { id: Date.now().toString(), ...req.body }
  products.push(newProduct)
  res.json({ success: true, data: newProduct, message: 'Produto criado' })
})

// ... outros endpoints

app.listen(3001, () => {
  console.log('API running on http://localhost:3001')
})
```

## 🚀 Deploy

Ao fazer deploy:

1. **Atualize as variáveis de ambiente** para os servidores de produção
2. **Configure CORS** adequadamente no backend
3. **Implemente rate limiting** para proteger a API
4. **Use HTTPS** em produção
5. **Implemente autenticação adequada**

---

**Para dúvidas sobre a integração, consulte a documentação da sua API.**
