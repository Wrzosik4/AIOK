import type {Product} from '../types/Product'

import {useState, useEffect} from "react"; 

export default function AddProductForm(
    {onAdd, onUpdate, product}: {
        onAdd: (product: Omit<Product, 'id'>) => void,
        onUpdate: (product: Product) => void,
        product: Product | null
    }
){
    const [name, setName] = useState('');
    const [category, setCategory] = useState('');
    const [quantity, setQuantity] = useState(1);
    const [unit, setUnit] = useState('szt.');
    const [expiration, setExpiration] = useState('');
    const [minQuantity, setMinQuantity] = useState(1);
    const [notes, setNotes] = useState('');

    //wypelnienie formularza danymi edytowanego produktu
    useEffect(() => {
        if(product){
            setName(product.name);
            setCategory(product.category);
            setQuantity(product.quantity);
            setUnit(product.unit);
            setExpiration(new Date(product.expiration).toISOString().split('T')[0]);
            setMinQuantity(product.minQuantity);
            setNotes(product.notes);
        }
    }, [product]);

    function handleSubmit(e: React.FormEvent<HTMLFormElement>){
        e.preventDefault();

        if(product){
            onUpdate({
                id: product.id,
                name,
                category,
                quantity,
                unit,
                expiration: new Date(expiration),
                dateAdded: product.dateAdded,
                minQuantity,
                notes
            });
        }
        else{
            onAdd({
                name,
                category,
                quantity,
                unit,
                expiration: new Date(expiration),
                dateAdded: new Date(),
                minQuantity,
                notes
            });
        }
    }

    return(
        <>
            <form onSubmit={handleSubmit}>
                <div>
                    <label>Nazwa produktu:</label>
                    <input value={name} onChange={e => setName(e.target.value)} required />
                </div>

                <div>
                    <label>Kategoria:</label>
                    <input value={category} onChange={e => setCategory(e.target.value)} required />
                </div>

                <div>
                    <label>Ilość:</label>
                    <input type="number" min="0" value={quantity}
                        onChange={e => setQuantity(Number(e.target.value))} required />
                </div>

                <div>
                    <label>Jednostka:</label>
                    <select value={unit} onChange={e => setUnit(e.target.value)}>
                        <option value="szt.">szt.</option>
                        <option value="kg">kg</option>
                        <option value="l">l</option>
                    </select>
                </div>

                <div>
                    <label>Termin ważności:</label>
                    <input type="date" value={expiration}
                        onChange={e => setExpiration(e.target.value)} required />
                </div>

                <div>
                    <label>Minimalna ilość:</label>
                    <input type="number" min="0" value={minQuantity}
                        onChange={e => setMinQuantity(Number(e.target.value))} required />
                </div>

                <div>
                    <label>Dodatkowe informacje:</label>
                    <input value={notes} onChange={e => setNotes(e.target.value)} />
                </div>
                
                <button type="submit">
                    {product ? 'Zapisz zmiany' : 'Dodaj produkt'}
                </button>
            </form>
        </>
    );
}
