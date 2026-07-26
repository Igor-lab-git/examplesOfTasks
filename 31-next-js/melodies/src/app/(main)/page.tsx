import { TrendingSongs } from "@/widgets/trending-songs";
import { Hero } from "@/widgets/hero";
import HERO_IMAGES from "@/shared/constants/heroImages";
import style from "./main.module.scss"
import HeroHomeContent from "@/widgets/hero/ui/HeroHome/HeroHomeContent";
import PlayListsPublic from "@/widgets/PlayListsPublic/PlayListsPublic";
import { DetailsModal } from "@/features/details-modal";
import { Suspense } from "react";
import SkeletonPage from "./SkeletonPage";
import type { Metadata } from "next";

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
      <DetailsModal />
      <Suspense fallback={<SkeletonPage />}>
        <Hero
          customClassName={style.customHero}
          backgroundImage={HERO_IMAGES.home.src}>
          <HeroHomeContent />
        </Hero>
      </Suspense>
      <TrendingSongs />
      <PlayListsPublic />
    </>
  );
};

export default Home;
