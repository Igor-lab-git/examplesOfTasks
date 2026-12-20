"use client";

export interface IBanner {
  title: string;
  price: string;
  text: string;
  onClick: () => void;
}

export const Banner = ({ title, price, text, onClick}: IBanner) => {
  return (
    <section>
        {title ? <h3>{title}</h3> : null}
        {price ? <h3>{price}</h3> : null}
        {text ? (
            <button onClick={onClick}>{text}</button>
        ) : null}
    </section>
  )
};
