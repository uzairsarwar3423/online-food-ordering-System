import { Product } from '@/types';

export const CATEGORIES_LIST = [
    { name: 'Pizza', icon: 'Pizza', path: '/menu?category=Pizza' },
    { name: 'Burger', icon: 'Beef', path: '/menu?category=Burger' },
    { name: 'Drinks', icon: 'CupSoda', path: '/menu?category=Drinks' },
    { name: 'Desserts', icon: 'IceCreamCone', path: '/menu?category=Desserts' },
    { name: 'Sandwich', icon: 'Sandwich', path: '/menu?category=Sandwich' },
    { name: 'Soups', icon: 'Soup', path: '/menu?category=Soups' },
];

export const PIZZA_SIZES = [
    { name: 'Small 10"', price: 0 },
    { name: 'Medium 12"', price: 5.00 },
    { name: 'Large 14"', price: 9.00 },
];

export const PIZZA_EXTRAS = [
    { name: 'Extra Cheese', price: 2.00 },
    { name: 'Mushrooms', price: 1.50 },
    { name: 'Olives', price: 1.00 },
];

export const BURGER_EXTRAS = [
    { name: 'Bacon', price: 2.50 },
    { name: 'Extra Patty', price: 4.00 },
    { name: 'Avocado', price: 2.00 },
];

export const ALL_PRODUCTS: Product[] = [
    // Pizzas
    {
        id: 'p1',
        name: 'Ultimate Pepperoni',
        price: 18.99,
        rating: 4.8,
        category: 'Pizza',
        image: 'https://images.unsplash.com/photo-1628840042765-356cda07504e?q=80&w=500&auto=format&fit=crop',
        description: 'Extra pepperoni with double mozzarella and signature tomato sauce.',
        sizes: PIZZA_SIZES,
        extras: PIZZA_EXTRAS,
        badge: 'Best Seller'
    },
    {
        id: 'p2',
        name: 'Margherita Bliss',
        price: 14.99,
        rating: 4.6,
        category: 'Pizza',
        image: 'https://images.unsplash.com/photo-1574071318508-1cdbad80ad38?q=80&w=500&auto=format&fit=crop',
        description: 'Fresh basil, bocconcini, and San Marzano tomatoes.',
        sizes: PIZZA_SIZES,
        extras: PIZZA_EXTRAS
    },

    // Burgers
    {
        id: 'b1',
        name: 'Ghost Pepper Burger',
        price: 12.99,
        rating: 4.9,
        category: 'Burger',
        image: 'https://images.unsplash.com/photo-1594212699903-ec8a3ecc50f1?q=80&w=500&auto=format&fit=crop',
        description: 'Triple beef patty with our signature ghost pepper sauce and melted cheddar.',
        badge: 'Spicy',
        extras: BURGER_EXTRAS
    },
    {
        id: 'b2',
        name: 'Classic Truffle Burger',
        price: 15.99,
        rating: 4.9,
        category: 'Burger',
        image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=500&auto=format&fit=crop',
        description: 'Wagyu beef with black truffle mayo and caramelized onions.',
        extras: BURGER_EXTRAS
    },

    // Drinks
    {
        id: 'd1',
        name: 'Classic Cola',
        price: 2.50,
        rating: 4.4,
        category: 'Drinks',
        image: 'https://images.unsplash.com/photo-1622483767028-3f66f32aef97?q=80&w=500&auto=format&fit=crop',
        description: 'Chilled signature cola with ice.'
    },
    {
        id: 'd2',
        name: 'Strawberry Shake',
        price: 5.50,
        rating: 4.9,
        category: 'Drinks',
        image: 'https://images.unsplash.com/photo-1572490122747-3968b75cc699?q=80&w=500&auto=format&fit=crop',
        description: 'Made with real strawberries and premium vanilla ice cream.'
    },
];
