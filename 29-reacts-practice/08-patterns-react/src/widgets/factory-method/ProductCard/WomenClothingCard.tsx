"use client";
import Image from "next/image";
import { IProduct } from "../ProductList/ProductList";

interface IProductCard {
  product: IProduct
}

export const WomenClothingCard = ({ product }: IProductCard) => {
  return (
    <article style={{width: "200px", height: "300px"}}>
      <Image
        src={product.image}
        width={150}
        height={250}
        alt={product.title}
      />
      <h2 style={{ color: "blue" }}>{product.category}</h2>
    </article>
  )
}
