import React from 'react';
import BaseLayout from "@/app/layouts/BaseLayout";

const DiscoverLayout = ({children}: { children: React.ReactNode }) => {
    return (
        <div >
            <BaseLayout>
                {children}
            </BaseLayout>
        </div>
    )
};

export default DiscoverLayout;
