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
  addProduct: (product) =>
    set((state) => {
      const groups = state.groups.map((g) => {
        if (!product.groupIds.includes(g.id)) return g
        if (g.productIds.includes(product.id)) return g
        return { ...g, productIds: [...g.productIds, product.id] }
      })

      return { products: [...state.products, product], groups }
    }),
  updateProduct: (id, product) =>
    set((state) => {
      const existing = state.products.find((p) => p.id === id)
      if (!existing) return state

      const newGroupIds = product.groupIds ?? existing.groupIds
      const removedGroupIds = existing.groupIds.filter((gid) => !newGroupIds.includes(gid))
      const addedGroupIds = newGroupIds.filter((gid) => !existing.groupIds.includes(gid))

      const groups = state.groups.map((g) => {
        if (addedGroupIds.includes(g.id) && !g.productIds.includes(id)) {
          return { ...g, productIds: [...g.productIds, id] }
        }
        if (removedGroupIds.includes(g.id) && g.productIds.includes(id)) {
          return { ...g, productIds: g.productIds.filter((pid) => pid !== id) }
        }
        return g
      })

      const products = state.products.map((p) => (p.id === id ? { ...p, ...product } : p))

      return { products, groups }
    }),
  deleteProduct: (id) =>
    set((state) => ({
      products: state.products.filter((p) => p.id !== id),
      groups: state.groups.map((g) => ({
        ...g,
        productIds: g.productIds.filter((pid) => pid !== id),
      })),
    })),
  getProductsByGroup: (groupId) => {
    const { products } = get()
    return products.filter((p) => p.groupIds.includes(groupId))
  },

  groups: [],
  setGroups: (groups) => set({ groups }),
  addGroup: (group) =>
    set((state) => {
      const products = state.products.map((p) => {
        if (!group.productIds.includes(p.id)) return p
        if (p.groupIds.includes(group.id)) return p
        return { ...p, groupIds: [...p.groupIds, group.id] }
      })

      return { groups: [...state.groups, group], products }
    }),
  updateGroup: (id, group) =>
    set((state) => {
      const existing = state.groups.find((g) => g.id === id)
      if (!existing) return state

      const newProductIds = group.productIds ?? existing.productIds
      const removedProductIds = existing.productIds.filter((pid) => !newProductIds.includes(pid))
      const addedProductIds = newProductIds.filter((pid) => !existing.productIds.includes(pid))

      const products = state.products.map((p) => {
        if (addedProductIds.includes(p.id) && !p.groupIds.includes(id)) {
          return { ...p, groupIds: [...p.groupIds, id] }
        }
        if (removedProductIds.includes(p.id) && p.groupIds.includes(id)) {
          return { ...p, groupIds: p.groupIds.filter((gid) => gid !== id) }
        }
        return p
      })

      const groups = state.groups.map((g) => (g.id === id ? { ...g, ...group } : g))

      return { groups, products }
    }),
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
