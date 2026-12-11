import type { SelectedProduct, OrderItem, ProductWithVariablePrice } from '@/types'
import { toLowerFirstChar } from '@/utils'
// import { logHandlers } from 'astro/config'
import { create } from 'zustand'

type Store = {
     order: OrderItem[]
     isOrderDrawerOpen: boolean
     toggleOrderDrawer: () => void
     addItem: (product : SelectedProduct) => void
     deleteItem: (product: OrderItem ) => void
     increaseQuantity: (product: OrderItem) => void
     decreaseQuantity: (product: OrderItem) => void
     updateItemSize: (product: OrderItem, newSize: OrderItem['size']) => void
}

export const useOrderStore = create<Store>()((set, get) => ({
    order: [],
    isOrderDrawerOpen: false,
     toggleOrderDrawer: () => {
        set((state) => ({ isOrderDrawerOpen: !state.isOrderDrawerOpen }))
    },
    addItem: (product) =>{

      const currentOrder = get().order


       // Revisar si el producto es variable
        const hasSize = Boolean(product.size)
        const key = hasSize ? `${product.id}-${toLowerFirstChar(product.size!)}` : undefined
    
   
        // Encontrar el Producto Duplicado
        const isMatch = (item: OrderItem) => hasSize ? item.key === key : item.id === product.id
        const existingItem = currentOrder.find(isMatch)

        let order : OrderItem[]
        
        if(existingItem) {
            order = currentOrder.map(item => 
                isMatch(item)
                    ? {
                        ...item,
                        quantity: item.quantity + 1,
                        subtotal: item.price * (item.quantity + 1)
                    } 
                    : item
            )
        } else {
            // Asegurar que el precio sea numérico
            const price = Number(product.price)

            const newItem = {
                ...product,
                price,
                quantity: 1,
                subtotal: price,
                key
            }

            order = [...currentOrder, newItem]
        }

        set({ order })
    },
    deleteItem: (product) => {
        const order = get().order.filter(item => 
            product.key ? item.key !== product.key : item.id !== product.id
        )
        set({ order })
    },

    increaseQuantity: (product) => {
        const isMatch = (item: OrderItem) => product.key ? item.key === product.key : item.id === product.id

        const order = get().order.map(item => 
            isMatch(item) ? 
            {
                ...item,
                quantity: item.quantity + 1,
                subtotal: item.price * (item.quantity + 1)
            }
            : item
        )
        set({order})
    },
    decreaseQuantity: (product) => {
        const isMatch = (item: OrderItem) => product.key ? item.key === product.key : item.id === product.id

        const order = get().order.map(item => 
            isMatch(item) ? 
            {
                ...item,
                quantity: item.quantity - 1,
                subtotal: item.price * (item.quantity - 1)
            }
            : item
        )
        set({order})
    },

 updateItemSize: async (product, newSize) => {
    if (!product.key || !newSize) return

    const res = await fetch(`/api/products/${product.id}`)
    const data = await res.json() as ProductWithVariablePrice

    const updatedData = Object.values(data.acf)
        .filter((value): value is { size: string; price: number } =>
            typeof value === 'object' &&
            value !== null &&
            'size' in value &&
            'price' in value
        )
        .find(value => value.size === newSize)

    if (!updatedData) return

    // Convertir el precio a número
    const price = Number(updatedData.price)

    const order = get().order
    const newKey = `${product.id}-${toLowerFirstChar(newSize)}`

    const isMatch = (item: OrderItem, key: string) => item.key === key

    const selectedIndex = order.findIndex(item => isMatch(item, product.key!))
    const existingIndex = order.findIndex(item => isMatch(item, newKey))

    if (selectedIndex === -1) return

    let updatedOrder = [...order]

    if (existingIndex !== -1) {
        const existingItem = updatedOrder[existingIndex]
        const mergedQuantity = existingItem.quantity + product.quantity

        updatedOrder[existingIndex] = {
            ...existingItem,
            quantity: mergedQuantity,
            subtotal: mergedQuantity * Number(existingItem.price)
        }

        if (existingIndex !== selectedIndex) {
            updatedOrder.splice(selectedIndex, 1)
        }
    } else {
        updatedOrder[selectedIndex] = {
            ...product,
            key: newKey,
            size: newSize,
            price,
            subtotal: product.quantity * price
        }
    }

    set({ order: updatedOrder })
}
}))
