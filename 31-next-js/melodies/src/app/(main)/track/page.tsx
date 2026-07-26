"use client"
import { redirect } from 'next/navigation';

const TrackIndexPage = () => {

    const handlToBack = () => {
        redirect('/');
    };

    return (
        <>
            <div>
                <h2>Opps! Nothing was found :(</h2>
                <button style={{color: "blue"}} onClick={handlToBack}>back</button>
            </div>
        </>
    )
};

export default TrackIndexPage;
