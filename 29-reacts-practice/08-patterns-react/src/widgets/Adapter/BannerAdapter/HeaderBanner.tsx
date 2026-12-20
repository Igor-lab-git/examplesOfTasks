"use client";
import { Banner } from "./Banner";
import { BannerAdapter } from "./BannerAdapter";

export const HeaderBanner = () => {
  const onClick = () => {
    console.log("Jenna");
  };

  return (
    <div>
      <Banner
        title={"Gold big hoops"}
        price={"199.99"}
        onClick={onClick}
        text={"View product"}
      />

      <BannerAdapter
        title={"Gold big hoops"}
        price={"199.99"}
        onAction={onClick}
        buttonLabel={"View product"}
      />
    </div>
  );
};
