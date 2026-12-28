import axios from 'axios';

import type { Product } from '../types/Product';

// Pobieranie wszystkich produktow
export async function getProducts(): Promise<Product[]> {
    // const response = await fetch('http://localhost:3001/products');

    const response = await axios.get<Product[]>('http://localhost:3001/products');

    // if (!response.ok) {
    //     throw new Error('Nie udalo sie pobrac produktow');
    // }

    return response.data;
}