export interface Product {
    id: number;
    name: string;
    category: string;
    quantity: number;
    unit: string;
    expiration: Date;
    dateAdded: Date;
    minQuantity: number;
    notes: string;
}