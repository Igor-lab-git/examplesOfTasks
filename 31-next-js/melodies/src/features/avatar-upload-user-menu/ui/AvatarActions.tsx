"use client";
import { useMenuProvider } from "@/shared/lib";
import style from "./AvatarActions.module.scss";
import React from "react";

interface IAvatarActions {
  onClick: () => void;
  handleDeleteAvatar: () => void;
};

const AvatarActions = ({ onClick, handleDeleteAvatar }: IAvatarActions) => {
  const { isUploading } = useMenuProvider();

  const handleMouseDown = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    onClick();
  };

  return (
    <div className={style.buttonContainer}>
      <button
        type="button"
        style={{ touchAction: "none" }}
        disabled={isUploading}
        onMouseDown={handleMouseDown}>change photo</button>
      <button
        type="button"
        onPointerDown={handleDeleteAvatar}>delete photo</button>
    </div>
  )
};

export default AvatarActions;
