"use client";
import { createContext, ReactNode, useEffect, useState } from "react";
import { getValueLocalStorage } from "../storage/storage";

interface IUserMenuProvider {
  children: ReactNode;
};

interface IUserMenuContext {
  avatarUrl: string;
  setAvatarUrl: (value: string) => void;
  isUploading: boolean;
  setIsUploading: (value: boolean) => void;
};

export const UserMenuContext = createContext<IUserMenuContext | undefined>(undefined);

export const UserMenuProvider = ({ children }: IUserMenuProvider) => {
  const [avatarUrl, setAvatarUrl] = useState<string>("");
  const [isUploading, setIsUploading] = useState<boolean>(false);

  useEffect(() => {
    const avatarLocalStorage = getValueLocalStorage<string, string>("userAvatar");

    if (avatarLocalStorage) {
      setAvatarUrl(avatarLocalStorage);
    }
  }, []);

  return (
    <UserMenuContext.Provider value={{ avatarUrl, setAvatarUrl, isUploading, setIsUploading }}>
      {children}
    </UserMenuContext.Provider>
  )
};

