import ProductItem from './ProductItem';
import type {Product} from "../types/Product"

export default function ProductList(
    {products, onEdit, onDelete}: 
    {
        products: Product[],
        onEdit: (product: Product) => void,
        onDelete: (id: number) => void
    }
){
    if(products.length === 0){
        return "Brak produktów w spiżarni";
    }
    
    return(
        <div>
            {products.map(p => (
                <ProductItem
                    key={p.id}
                    product={p}
                    onEdit={onEdit}
                    onDelete={onDelete}
                />
            ))}
        </div>
    );
}