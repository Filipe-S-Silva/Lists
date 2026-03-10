import { create } from 'zustand'
import { Product, Group } from '@/types'

interface AppStore {
  // Products
  products: Product[]
  setProducts: (products: Product[]) => void
  addProduct: (product: Product) => void
  updateProduct: (id: string, product: Partial<Product>) => void
  deleteProduct: (id: string) => void
  getProductsByGroup: (groupId: string) => Product[]

  // Groups
  groups: Group[]
  setGroups: (groups: Group[]) => void
  addGroup: (group: Group) => void
  updateGroup: (id: string, group: Partial<Group>) => void
  deleteGroup: (id: string) => void

  // Search
  searchTerm: string
  setSearchTerm: (term: string) => void
}

export const useStore = create<AppStore>((set, get) => ({
  products: [],
  setProducts: (products) => set({ products }),
  addProduct: (product) => set((state) => ({ products: [...state.products, product] })),
  updateProduct: (id, product) =>
    set((state) => ({
      products: state.products.map((p) => (p.id === id ? { ...p, ...product } : p)),
    })),
  deleteProduct: (id) =>
    set((state) => ({
      products: state.products.filter((p) => p.id !== id),
      groups: state.groups.map((g) => ({
        ...g,
        productIds: g.productIds.filter((pid) => pid !== id),
      })),
    })),
  getProductsByGroup: (groupId) => {
    const { products, groups } = get()
    const group = groups.find((g) => g.id === groupId)
    if (!group) return []
    return products.filter((p) => group.productIds.includes(p.id))
  },

  groups: [],
  setGroups: (groups) => set({ groups }),
  addGroup: (group) => set((state) => ({ groups: [...state.groups, group] })),
  updateGroup: (id, group) =>
    set((state) => ({
      groups: state.groups.map((g) => (g.id === id ? { ...g, ...group } : g)),
    })),
  deleteGroup: (id) =>
    set((state) => ({
      groups: state.groups.filter((g) => g.id !== id),
      products: state.products.map((p) => ({
        ...p,
        groupIds: p.groupIds.filter((gid) => gid !== id),
      })),
    })),

  searchTerm: '',
  setSearchTerm: (term) => set({ searchTerm: term }),
}))
