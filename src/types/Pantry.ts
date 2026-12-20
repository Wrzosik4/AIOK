import type { Product } from './Product';

export interface Pantry {
    id: number;
    name: string;
    products: Product[];
}