"use client";
import { useFetch } from "@/shared/hooks/useFetch";
import { CardUser } from "./CardUser";

interface IUser {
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
        }
    },
    phone: string;
    website: string;
    company: {
        name: string;
        catchPhrase: string;
        bs: string;
    }
}

export const UsersList = () => {
    const { data } = useFetch<IUser[]>("https://jsonplaceholder.typicode.com/users", true);

    return (
        <ul style={{display: "flex", columnGap: "10px"}}>
            {data && data.slice(0, 5).map((user) => (
                <li key={user.id}>
                    <CardUser
                        header={<h4 style={{color: "red", fontSize: "10px", backgroundColor: "green"}}>Информация о пользоваетеле: {user.id}</h4>}
                        footer={<button style={{color: "tomato", fontSize: "16px", backgroundColor: "wheat"}}>Подробнее</button>}
                        >
                        <div style={{ fontSize: "14px"}}>
                            <p>{user.name}</p>
                            <p>{user.username}</p>
                            <p>{user.email}</p>
                        </div>
                    </CardUser>
                </li>
            ))}
        </ul>
    )
}
