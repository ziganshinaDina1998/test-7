export interface MenuItem {
    id: string;
    name: string;
    price: number;
    image: string;
    category: string;
}

export interface OrderItem {
    id: string;
    name: string;
    price: number;
    count: number;
}