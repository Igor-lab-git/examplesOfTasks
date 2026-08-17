import React from 'react';
import style from './DiscoverPage.module.scss'

const PageDiscover = () => {
    return (
        <div className={style.page}>
            <h1>PageDiscover</h1>
            <aside className={style.aside}>
                <h3>aside</h3>
            </aside>

            <div className={style.content}>
                <h3>main</h3>
            </div>

            <div className={style.player}>
                <h3>player</h3>
            </div>
        </div>
    );
};

export default PageDiscover;