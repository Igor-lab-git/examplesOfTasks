import Image from "next/image";
import iconLabelAlbums from "./img/icon-label-albums.png"

const HeroAlbumContent = () => {
    return (
        <div>
            <Image src={iconLabelAlbums}  width={70} height={70} alt={""}/>
            <h3 style={{color: "white"}}>Trending songs mix </h3>
            <p>ptate mcree, nightmares, the neighberhood, doja cat and ...</p>
            <div>
                <span>20 songs</span>
                <span>1h 36m</span>
            </div>
        </div>
    );
};

export default HeroAlbumContent;