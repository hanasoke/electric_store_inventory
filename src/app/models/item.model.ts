export interface Item {
    id?: number;
    name: string;
    category_id: number;
    category_name?: string;
    brand: string;
    price_per_unit: number;
    stock: number;
    description?: string;
    created_at?: Date;
}