"use client";
import { ProductCard } from '../ProductCard/ProductCard';
import { useFetch } from '@/shared/hooks/useFetch';

export interface IProduct {
    id: number;
    title: string;
    price: number;
    description: string;
    category: string;
    image: string;
    rating: {
        rate: number;
        count: number;
    }
}

export const ProductList = () => {
    const { data, refetch } = useFetch<IProduct[]>("https://fakestoreapi.com/products", true);

    return (
        <div>
            <button
                style={{ padding: "3px", backgroundColor: "wheat", color: "blue", border: "1px solid black", borderRadius: "5px" }}
                onClick={refetch}>Update data</button>
            <ul
                style={{ display: "flex", flexWrap: "wrap", gap: "10px", rowGap: "25px" }}
                className={`list-reset`}>
                {data && data.map((product) => (
                    <li
                        key={product.id}>
                        <ProductCard product={product} />
                    </li>
                ))}
            </ul>
        </div>
    )
}
