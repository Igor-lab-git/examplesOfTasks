"use client";
import Image from "next/image";
import { IProduct } from "../ProductList/ProductList";

interface IProductCard {
  product: IProduct
}

export const JeweleryCard = ({ product }: IProductCard) => {
  return (
    <article style={{ width: "200px", height: "300px" }}>
      <h2 style={{ color: "yellow" }}>{product.category}</h2>
      <Image
        src={product.image}
        width={150}
        height={250}
        alt={product.title}
      />
      <span style={{color: "red"}}>{product.price}</span>
    </article>
  )
}

