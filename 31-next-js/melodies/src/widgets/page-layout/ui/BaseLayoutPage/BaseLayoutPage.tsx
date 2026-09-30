import {ReactNode, Suspense} from "react";
import SkeletonPage from "@/app/(main)/SkeletonPage";
import {Header} from "@/widgets/header";
import LayoutBackground from "@/widgets/page-layout/ui/LayoutBackground/LayoutBackground";
import {Footer} from "@/widgets/footer";
import style from "./BaseLayoutPage.module.scss";

interface IBaseLayoutPage {
    children: ReactNode;
    showHero: boolean;
    backgroundImage?: string;
    backgroundColor?: string;
    renderHero?: ReactNode;
}

const BaseLayoutPage = ({children, showHero = false, backgroundImage,backgroundColor, renderHero}: IBaseLayoutPage) => {
    return (<>
            <div className={style.baseLayoutPageWrapper}>
                <Header/>
                <LayoutBackground
                    backgroundColor={backgroundColor}
                    backgroundImage={backgroundImage}>
                    {showHero && (
                        <Suspense fallback={<SkeletonPage/>}>
                            <section style={{height: "100%", display: "flex"}}>
                                {renderHero}
                            </section>
                        </Suspense>)}
                </LayoutBackground>
            </div>
            {children}
            <Footer/>
        </>);
};

export default BaseLayoutPage;