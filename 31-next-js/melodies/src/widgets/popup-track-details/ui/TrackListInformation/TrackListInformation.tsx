"use client";
import React, {ReactNode} from 'react';
import style from "./TrackListInformation.module.scss";

interface IInfoItem {
    label: string;
    value: ReactNode;
}

interface ITrackListInformation {
    items: IInfoItem[];
    ariaLabel?: string;
}

const TrackListInformation = ({items, ariaLabel}: ITrackListInformation) => {
    return (
        <dl
            aria-label={ariaLabel}
            className={style.listInformation}>
            {items.map(({label, value}) => (
                <div
                    key={label}
                    className={style.itemRow}>
                    <dt className={style.itemLabel}>{label}</dt>
                    <dd className={style.itemValue}>
                        {label === "Duration" ? (
                            <time dateTime="PT42S">{value}</time>
                        ) : (
                            value
                        )}
                    </dd>
                </div>
            ))}
        </dl>
    );
};

export default TrackListInformation;