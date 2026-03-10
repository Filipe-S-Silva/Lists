import { Product, Group, ApiResponse } from '@/types'

// Mock data
const mockProducts: Product[] = [
  {
    id: '1',
    name: 'Notebook Dell',
    code: 'NB-DELL-001',
    observation: 'Notebook de alta performance',
    groupIds: ['1', '2'],
    createdAt: new Date('2024-01-01'),
    updatedAt: new Date('2024-01-01'),
  },
  {
    id: '2',
    name: 'Mouse Logitech',
    code: 'MS-LOG-002',
    observation: 'Mouse sem fio com bateria de longa duração',
    groupIds: ['2'],
    createdAt: new Date('2024-01-05'),
    updatedAt: new Date('2024-01-05'),
  },
  {
    id: '3',
    name: 'Teclado Mecânico',
    code: 'KB-MEC-003',
    observation: 'Teclado RGB 87 teclas',
    groupIds: ['2'],
    createdAt: new Date('2024-01-10'),
    updatedAt: new Date('2024-01-10'),
  },
  {
    id: '4',
    name: 'Monitor LG 27"',
    code: 'MN-LG-004',
    observation: 'Monitor 4K com painel IPS',
    groupIds: ['1'],
    createdAt: new Date('2024-01-15'),
    updatedAt: new Date('2024-01-15'),
  },
  {
    id: '5',
    name: 'Webcam HD',
    code: 'WC-HD-005',
    observation: 'Webcam 1080p com microfone integrado',
    groupIds: [],
    createdAt: new Date('2024-01-20'),
    updatedAt: new Date('2024-01-20'),
  },
]

const mockGroups: Group[] = [
  {
    id: '1',
    name: 'Computadores',
    productIds: ['1', '4'],
    createdAt: new Date('2024-01-01'),
    updatedAt: new Date('2024-01-01'),
  },
  {
    id: '2',
    name: 'Periféricos',
    productIds: ['1', '2', '3'],
    createdAt: new Date('2024-01-05'),
    updatedAt: new Date('2024-01-05'),
  },
]

// Simulate API delay
const delay = (ms: number = 500) => new Promise((resolve) => setTimeout(resolve, ms))

// Product API
export const productApi = {
  async getAll(): Promise<ApiResponse<Product[]>> {
    await delay()
    return { success: true, data: mockProducts }
  },

  async getById(id: string): Promise<ApiResponse<Product>> {
    await delay()
    const product = mockProducts.find((p) => p.id === id)
    if (!product) {
      return { success: false, error: 'Produto não encontrado' }
    }
    return { success: true, data: product }
  },

  async create(product: Omit<Product, 'id' | 'createdAt' | 'updatedAt'>): Promise<ApiResponse<Product>> {
    await delay()
    const newProduct: Product = {
      ...product,
      id: Date.now().toString(),
      createdAt: new Date(),
      updatedAt: new Date(),
    }
    mockProducts.push(newProduct)
    return { success: true, data: newProduct, message: 'Produto criado com sucesso' }
  },

  async update(id: string, updates: Partial<Product>): Promise<ApiResponse<Product>> {
    await delay()
    const index = mockProducts.findIndex((p) => p.id === id)
    if (index === -1) {
      return { success: false, error: 'Produto não encontrado' }
    }
    const updated = { ...mockProducts[index], ...updates, updatedAt: new Date() }
    mockProducts[index] = updated
    return { success: true, data: updated, message: 'Produto atualizado com sucesso' }
  },

  async delete(id: string): Promise<ApiResponse<void>> {
    await delay()
    const index = mockProducts.findIndex((p) => p.id === id)
    if (index === -1) {
      return { success: false, error: 'Produto não encontrado' }
    }
    mockProducts.splice(index, 1)
    return { success: true, message: 'Produto deletado com sucesso' }
  },
}

// Group API
export const groupApi = {
  async getAll(): Promise<ApiResponse<Group[]>> {
    await delay()
    return { success: true, data: mockGroups }
  },

  async getById(id: string): Promise<ApiResponse<Group>> {
    await delay()
    const group = mockGroups.find((g) => g.id === id)
    if (!group) {
      return { success: false, error: 'Grupo não encontrado' }
    }
    return { success: true, data: group }
  },

  async create(group: Omit<Group, 'id' | 'createdAt' | 'updatedAt'>): Promise<ApiResponse<Group>> {
    await delay()
    const newGroup: Group = {
      ...group,
      id: Date.now().toString(),
      createdAt: new Date(),
      updatedAt: new Date(),
    }
    mockGroups.push(newGroup)
    return { success: true, data: newGroup, message: 'Grupo criado com sucesso' }
  },

  async update(id: string, updates: Partial<Group>): Promise<ApiResponse<Group>> {
    await delay()
    const index = mockGroups.findIndex((g) => g.id === id)
    if (index === -1) {
      return { success: false, error: 'Grupo não encontrado' }
    }
    const updated = { ...mockGroups[index], ...updates, updatedAt: new Date() }
    mockGroups[index] = updated
    return { success: true, data: updated, message: 'Grupo atualizado com sucesso' }
  },

  async delete(id: string): Promise<ApiResponse<void>> {
    await delay()
    const index = mockGroups.findIndex((g) => g.id === id)
    if (index === -1) {
      return { success: false, error: 'Grupo não encontrado' }
    }
    mockGroups.splice(index, 1)
    return { success: true, message: 'Grupo deletado com sucesso' }
  },
}
