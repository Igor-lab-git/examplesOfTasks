"use client";
import { IUser } from "./Adapter";

export const adaptUserData = (user: IUser) => {
  return {
    id: user.id,
    name: user.name,
    username: user.username,
    email: user.email,
    street: user.address.street,
    suite: user.address.suite,
    city: user.address.city,
    zipcode: user.address.zipcode,
    phone: user.phone,
    website: user.website,
  };
};
