import ProductList from '../components/ProductList';
import AddProductForm from "../components/AddProductForm";

import type { Product } from "../types/Product";

import { useState, useEffect } from "react";

import { generateNotifications } from "../services/NotificationService";
import type { Notification } from "../services/NotificationService";
import NotificationList from "../components/NotificationList";

export default function PantryPage(){
    
    const [products, setProducts] = useState<Product[]>([]);
    const [notifications, setNotifications] = useState<Notification[]>([]);

    useEffect(() => {
        fetch('http://localhost:3001/products')
            .then(response => response.json())
            .then(data => setProducts(data));
    }, []);

    useEffect(() => {
        setNotifications(generateNotifications(products));
    }, [products]);

    const [isAdd, setIsAdd] = useState(false);

    async function handleAdd(product: Omit<Product, 'id'>){
        const response = await fetch('http://localhost:3001/products', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(product)
        });

        const newProduct: Product = await response.json();

        setProducts(prev => [...prev, newProduct]);
    }

    async function handleDelete(id: number): void {
        await fetch(`http://localhost:3001/products/${id}`, {
            method: 'DELETE'
        })

        setProducts(products.filter(product => product.id !== id));
    }

    async function handleEdit(product: Product): void{
        console.log(`Edytowany produkt: ${product}`)
    }

    return(
        <div>
            <NotificationList notifications={notifications} />

            <br/>

            <button onClick={() => setIsAdd(!isAdd)}>Dodaj nowy produkt</button>
            
            {isAdd && 
                <AddProductForm
                    onAdd={handleAdd}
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