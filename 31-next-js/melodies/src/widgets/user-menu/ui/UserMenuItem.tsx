"use client";
import React from "react";

interface IUserMenuItem {
  children: React.ReactNode;
  danger?: boolean;
  className: string
};

const UserMenuItem = ({ children, danger, className }: IUserMenuItem) => {
  return (
    <li 
      className={className}>
      {children}
    </li>
  )
};

export default UserMenuItem;
