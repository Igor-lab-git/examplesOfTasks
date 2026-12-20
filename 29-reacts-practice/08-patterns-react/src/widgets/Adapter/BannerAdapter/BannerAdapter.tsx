"use client";
import { Banner, IBanner } from "./Banner";

interface IBannerAdapter {
  title: string;
  price: string;
  buttonLabel: string;
  onAction: () => void;
}

export const BannerAdapter = ({
  title,
  price,
  buttonLabel,
  onAction,
}: IBannerAdapter) => {

  const adapterProps: IBanner = {
    title,
    price,
    text: buttonLabel,
    onClick: onAction,
  };

  return <Banner {...adapterProps}/>;
};


// https://nextjs.org/docs/app/guides/forms