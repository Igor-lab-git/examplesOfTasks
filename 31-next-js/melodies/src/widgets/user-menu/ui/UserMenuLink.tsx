"use client";
import Image from "next/image";
import Link from "next/link";

interface IUserMenuLink {
    label: string;
    icon: string;
    href?: string;
    classNameButton?: string;
};

const UserMenuLink = ({ label, icon, href, classNameButton }: IUserMenuLink) => {
    return (
        <>
            <Link
                className={classNameButton}
                href={href || ""}
                role="menuitem">
                <Image
                    src={icon}
                    width={20}
                    height={20}
                    alt=""
                    aria-hidden="true" />
                <span>{label}</span>
            </Link>
        </>
    )
};

export default UserMenuLink;
