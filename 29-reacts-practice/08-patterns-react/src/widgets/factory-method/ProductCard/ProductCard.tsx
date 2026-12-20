"use client";
import { IProduct } from "../ProductList/ProductList";
import { ElectronicsCard } from "./ElectronicsCard";
import { JeweleryCard } from "./JeweleryCard";
import { MenClothingCard } from "./MenClothingCard";
import { WomenClothingCard } from "./WomenClothingCard";

interface IProductCard {
  product: IProduct
}

export const ProductCard = ({product}: IProductCard) => {
  switch (product.category) {
    case "women's clothing":
      return <WomenClothingCard product={product}/>
    case "electronics":
      return <ElectronicsCard product={product}/>
    case "jewelery":
      return <JeweleryCard product={product}/>
    case "men's clothing":
      return <MenClothingCard product={product}/>
    default:
      return null;
  }
}
