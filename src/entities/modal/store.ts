import { create } from "zustand";
import type { IProduct } from "./productInterface";
import axios from "axios";
import { api } from "../../shared/api/base";
import useDbouns from "../../shared/dbouns/Dbounse";

export interface ICart extends IProduct {
    qty: number
}

interface ProductState {
    product: IProduct[],  // Хамаи ПРадуктоом
    cart: ICart[]         // Карзинкам
    favorits: IProduct[]  // Избренниом
    isLoading: boolean    // Барои Загрузкакнак
    search: string        // Поискавикум
    filtred: IProduct[]   // Филтратиям
    // dbouns: string        // dbouns
}

interface ProductAction {

    fetchProduct: () => Promise<void>        // Запросроикнак

    addToCart: (items: IProduct) => void     // Для добавления в Карзинку

    addToFavorite: (item: IProduct) => void  // Для добавления в Избренние

    delletFromCart: (id: string) => void     // Барои Удалит кардан ай Карзинку

    setSearcher: (items: string) => void     // Барои Поискавик

    setFiltred: () => void     // Барои Филтратсия

}




export const useStor = create<ProductState & ProductAction>((set, get) => ({

    product: [],
    cart: [],
    favorits: [],
    isLoading: false,
    search: '',
    filtred: [],
    // dbouns: '',




    fetchProduct: async () => {
        set({ isLoading: true })
        try {
            const response = await api.get("/products")
            set({ product: response.data,
                filtred: response.data,
             })

        } catch (error) {
            console.log(error)
        } finally {
            set({ isLoading: false })
        }
    },

    // Добавления в Карзине
    addToCart: (items) => set((state) => {
        const isExistToCart = state.cart.find(f => f.id === items.id)

        if (isExistToCart) {
            return {
                cart: state.cart.map((i) =>
                    i.id === items.id
                        ? { ...i, qty: i.qty + 1 }
                        : i
                )
            }
        }

        return { cart: [...state.cart, { ...items, qty: 1 }] }
    }),

    // Добавления в Избренние
    addToFavorite: (items) => set((state) => {

        const isExistToFavorite = state.favorits.some(j => j.id === items.id)

        if (isExistToFavorite) {
            return {
                favorits: state.favorits.filter(d => d.id !== items.id)
            }
        }

        return { favorits: [...state.favorits, items] }
    }),

    // Удалит кардан ай карзинка
    delletFromCart: (id) => set((state) => {
        const isExist = state.cart.find(d => d.id === id)

        if (isExist) {
            if (isExist.qty > 1) {
                return {
                    cart: state.cart.map(item =>
                        item.id === id
                            ? { ...item, qty: item.qty - 1 }
                            : item
                    )
                }
            }
        }
        return { cart: state.cart.filter(f => f.id !== id) }
    }),

    // Searcher
    setSearcher: (item) => set({ search: item }),

    // Филтратсия
    setFiltred: () => set((state) => {
        
        const filteredList = state.product.filter(item => 
            item.title.toLowerCase().includes(state.search.toLowerCase())
        )

        return {filtred: filteredList}
    })
}))

