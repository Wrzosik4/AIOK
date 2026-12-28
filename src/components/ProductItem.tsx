import type { Product } from "../types/Product";


export default function ProductItem(
    {product, onEdit, onDelete}: {
        product: Product, 
        onEdit: (product: Product) => void,
        onDelete: (id: number) => void
    }){

    return (
        <div style={{border: "1px dotted black", margin: "5px", padding: "5px", borderRadius: "15px"}}>
            <h3>{product.name}</h3>

            <p>Kategoria: {product.category}</p>
            <p>Ilość: {product.quantity} {product.unit}</p>
            <p>Data dodania: {new Date(product.dateAdded).toLocaleDateString("pl-PL")}</p>
            <p>Termin ważności: {new Date(product.expiration).toLocaleDateString("pl-PL")}</p>
            <p>Minimalna ilość: {product.minQuantity}</p>
            <p>Informacje: {product.notes || 'Brak'}</p>

            <button onClick={() => onEdit(product)}>
                Edytuj
            </button>

            <button onClick={() => onDelete(product.id)}>
                Usuń
            </button>
        </div>
    );
}