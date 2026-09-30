import React from 'react';
import BaseLayout from "@/app/layouts/BaseLayout";

const CollectionLayout = ({children}: { children: React.ReactNode }) => {
    return (
        <div>
            <BaseLayout>
                {children}
            </BaseLayout>
        </div>
    )
};

export default CollectionLayout;
