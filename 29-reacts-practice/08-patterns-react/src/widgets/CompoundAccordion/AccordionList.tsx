"use client";
import { useFetch } from "@/shared/hooks/useFetch";
import { Accordion } from "./Accordion";

interface IPost {
    userId: number;
    id: number;
    title: string;
    body: string;
}

export const AccordionList = () => {
    const { data } = useFetch<IPost[]>("https://jsonplaceholder.typicode.com/posts", true);

    return (
        <Accordion>
            {data && data.slice(0, 5).map((post) => (
                <Accordion.Item
                    key={post.id}
                    id={post.id}
                    title={post.title}
                    body={post.body} />
            ))}
        </Accordion>
    )
}
