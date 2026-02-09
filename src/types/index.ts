export interface ProductOption {
    name: string;
    price: number;
}

export interface Product {
    id: string;
    name: string;
    price: number;
    rating: number;
    image: string;
    description: string;
    category: string;
    badge?: string;
    sizes?: ProductOption[];
    extras?: ProductOption[];
}

export interface Category {
    id: string;
    name: string;
    icon: string; // Lucide icon name
    path: string;
}

export interface NavLink {
    label: string;
    path: string;
}
