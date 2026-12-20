import type {Product} from '../types/Product'

import {useState} from "react"; 

export default function AddProductForm(
    {onAdd}: {
        onAdd: (product: Omit<Product, 'id'>) => void
    }
){
    const [name, setName] = useState('');
    const [category, setCategory] = useState('');
    const [quantity, setQuantity] = useState(1);
    const [unit, setUnit] = useState('szt.');
    const [expiration, setExpiration] = useState('');
    const [minQuantity, setMinQuantity] = useState(1);
    const [notes, setNotes] = useState('');

    function handleSubmit(){
        onAdd({
            name,
            category,
            quantity,
            unit,
            expiration: new Date(expiration),
            dateAdded: new Date(),
            minQuantity,
            notes
        })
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
                
                <button type="submit">Dodaj produkt</button>
            </form>
        </>
    );
}