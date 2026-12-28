import axios from "axios";

import ProductList from '../components/ProductList';
import ProductForm from "../components/ProductForm";

import type { Product } from "../types/Product";

import { useState, useEffect } from "react";

import { generateNotifications } from "../services/NotificationService";
import type { Notification } from "../services/NotificationService";
import NotificationList from "../components/NotificationList";

export default function PantryPage(){
    
    const [products, setProducts] = useState<Product[]>([]);
    const [notifications, setNotifications] = useState<Notification[]>([]);

    useEffect(() => {
        // fetch('http://localhost:3001/products')
        //     .then(response => response.json())
        //     .then(data => setProducts(data));

        axios.get('http://localhost:3001/products')
            .then(response => setProducts(response.data));
    }, []);

    useEffect(() => {
        setNotifications(generateNotifications(products));
    }, [products]);

    const [isAdd, setIsAdd] = useState(false);

    async function handleAdd(product: Omit<Product, 'id'>){
        // const response = await fetch('http://localhost:3001/products', {
        //     method: 'POST',
        //     headers: {
        //         'Content-Type': 'application/json'
        //     },
        //     body: JSON.stringify(product)
        // });
        const response = await axios.post('http://localhost:3001/products', product)

        const newProduct: Product = response.data;

        setProducts(prev => [...prev, newProduct]);
    }

    async function handleDelete(id: number): Promise<void> {
        // await fetch(`http://localhost:3001/products/${id}`, {
        //     method: 'DELETE'
        // })

        await axios.delete(`http://localhost:3001/products/${id}`);

        setProducts(products.filter(product => product.id !== id));
    }

    const [editingProduct, setEditingProduct] = useState<Product | null>(null);

    async function handleEdit(product: Product): void{
        setEditingProduct(product);
        setIsAdd(true);
    }

    async function handleUpdate(product: Product) {
        const response = await axios.put(
            `http://localhost:3001/products/${product.id}`,
            product
        );

        setProducts(prev =>
            prev.map(p => p.id === product.id ? response.data : p)
        );

        setEditingProduct(null);
        setIsAdd(false);
    }

    return(
        <div>
            <NotificationList notifications={notifications} />

            <br/>

            <button onClick={() => setIsAdd(!isAdd)}>Dodaj nowy produkt</button>
            
            {isAdd && 
                <ProductForm
                    onAdd={handleAdd}
                    onUpdate={handleUpdate}
                    product={editingProduct}
                />
            }

            <h2>Produkty:</h2>

            <div>
                <ProductList 
                    products = {products}
                    onEdit={handleEdit}
                    onDelete={handleDelete}
                />
            </div>

            
        </div>
    );
}