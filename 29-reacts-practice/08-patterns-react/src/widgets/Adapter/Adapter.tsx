"use client";
import { getUser } from "./getUser";

export interface IUser {
  id: number;
  name: string;
  username: string;
  email: string;
  address: {
    street: string;
    suite: string;
    city: string;
    zipcode: string;
    geo: {
      lat: string;
      lng: string;
    };
  };
  phone: string;
  website: string;
  company: {
    name: string;
    catchPhrase: string;
    bs: string;
  };
}

const Adapter = () => {
    const data = getUser("https://jsonplaceholder.typicode.com/users");

  return <div>
    {data && data.map((user) => (
        <div key={user.id}>
            <h2>{user.name}</h2>
            <span>{user.email}</span>
            <span>{user.phone}</span>
            <span>{user.street}</span>
            <span>{user.website}</span>
        </div>
    ))}
  </div>;
};

export default Adapter;
