import React from "react";
import Products from "@/app/(dashboard)/albums/api/Products";import {BaseLayoutPage} from "@/widgets";
import HeroAlbumContent from "@/widgets/hero/ui/HeroAlbumContent/HeroAlbumContent";


const AlbumsPage = () => {
    return (
        <>
            <BaseLayoutPage
                showHero={true}
                backgroundColor={"#0E9EEF"}
                renderHero={<HeroAlbumContent/>}>
                <div style={{height: '90vh', width: '100%'}}></div>
                <h1>AlbumsPage</h1>
            </BaseLayoutPage>

            <section>
                <Products/>
            </section>
        </>


    )
};

export default AlbumsPage;
