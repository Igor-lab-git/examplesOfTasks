"use client";
import {useEffect, useState} from "react";
import Image from "next/image";

interface IProducts {
    id: number;
    title: string;
    slug: string;
    price: 10,
    description: string;
    category: {
        id: number;
        name: string;
        slug: string;
        image: string;
        creationAt: string;
        updatedAt: string;
    },
    images: string[],
    creationAt: string;
    updatedAt: string;
}

const Products = () => {
    const [products, setProducts] = useState<IProducts[]>([]);

    useEffect(() => {
        fetch("https://api.escuelajs.co/api/v1/products")
            .then(res => res.json())
            .then(data => setProducts(data))
            .catch(err => console.log(err));

    }, [])
    return (
        <div>
            {products && products.length > 0 && products.map(product => (
                <div key={product.id}>
                    {/*<Image src={product?.images[0]} alt={"image product"} width={200} height={200} />*/}
                    <h4>{product.title}</h4>
                    <p>{product.description}</p>
                    <div>
                        <span>{product.price}</span>
                        <span>{product.creationAt}</span>
                    </div>
                </div>
            ))}
        </div>
    );
};

export default Products;