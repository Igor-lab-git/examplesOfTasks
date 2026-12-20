"use client";
import { useFetch } from "@/shared/hooks/useFetch";
import { IUser } from "./Adapter";
import { adaptUserData } from "./adaptUserData";

export const getUser = (url: string) => {
    const { data } = useFetch<IUser[]>(url, true);

    return data ? data?.map((user) => adaptUserData(user)) : [];
}