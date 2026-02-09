import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface CartItem {
    id: string;
    name: string;
    price: number;
    image: string;
    quantity: number;
    customizations?: {
        size?: string;
        extras?: string[];
    };
    uniqueId: string;
}

interface CartState {
    items: CartItem[];
    addItem: (item: Omit<CartItem, 'quantity' | 'uniqueId'>, quantity?: number) => void;
    removeItem: (uniqueId: string) => void;
    updateQuantity: (uniqueId: string, quantity: number) => void;
    clearCart: () => void;
    getTotal: () => number;
    getItemCount: () => number;
}

export const useCartStore = create<CartState>()(
    persist(
        (set, get) => ({
            items: [],
            addItem: (item, quantity = 1) => {
                const extrasStr = (item.customizations?.extras || []).sort().join(',');
                const uniqueId = `${item.id}-${item.customizations?.size || 'default'}-${extrasStr}`;
                const currentItems = get().items;
                const existingItem = currentItems.find((i) => i.uniqueId === uniqueId);

                if (existingItem) {
                    set({
                        items: currentItems.map((i) =>
                            i.uniqueId === uniqueId ? { ...i, quantity: i.quantity + quantity } : i
                        ),
                    });
                } else {
                    set({ items: [...currentItems, { ...item, quantity, uniqueId }] });
                }
            },
            removeItem: (uniqueId) => {
                set({ items: get().items.filter((i) => i.uniqueId !== uniqueId) });
            },
            updateQuantity: (uniqueId, quantity) => {
                if (quantity <= 0) {
                    get().removeItem(uniqueId);
                    return;
                }
                set({
                    items: get().items.map((i) =>
                        i.uniqueId === uniqueId ? { ...i, quantity } : i
                    ),
                });
            },
            clearCart: () => set({ items: [] }),
            getTotal: () => {
                return get().items.reduce(
                    (total, item) => total + item.price * item.quantity,
                    0
                );
            },
            getItemCount: () => {
                return get().items.reduce((count, item) => count + item.quantity, 0);
            },
        }),
        {
            name: 'cart-storage',
        }
    )
);
