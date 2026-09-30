// import { Suspense } from "react";
// import SkeletonPage from "./SkeletonPage";
import type { Metadata } from "next";import { TrendingSongs } from "@/widgets/trending-songs";
// import { Hero } from "@/widgets/hero";
// import HERO_IMAGES from "@/shared/constants/heroImages";
// import style from "./main.module.scss"
// import HeroHomeContent from "@/widgets/hero/ui/HeroHome/HeroHomeContent";
import PlayListsPublic from "@/widgets/PlayListsPublic/PlayListsPublic";
import {BaseLayoutPage, PopupTrackDetails} from "@/widgets";
import HeroHomeContent from "@/widgets/hero/ui/HeroHome/HeroHomeContent";
import HERO_IMAGES from "@/shared/constants/heroImages";

export const metadata: Metadata= {
  title: "Melody homepage",
  icons: {
    icon: "/favicon.ico"
  },
  description: "App Melodies music, melody homepage",
};

const Home = async () => {
  
  return (
    <>
        <BaseLayoutPage
            backgroundImage={HERO_IMAGES.home.src}
            showHero={true}
            renderHero={<HeroHomeContent/>}>

            <PopupTrackDetails />
            <TrendingSongs />
            <PlayListsPublic />
        </BaseLayoutPage>
    </>
  );
};

export default Home;
