"use client";
import { createContext, ReactNode, useContext, useState } from "react";

type AccordionComponent = React.FunctionComponent<IAccordion> & {
  Item: React.FunctionComponent<IAccordionItem>;
};

interface IAccordion {
  children: ReactNode;
}

interface IAccordionItem {
  id: number;
  title: string;
  body: string;
}

interface IContext {
  idPost: number | null;
  togglePost: (id: number) => void;
}

const AccordionContext = createContext<IContext | null>(null);

export const AccordionBase = ({ children }: IAccordion) => {
  const [idPost, setIdPost] = useState<number | null>(null);

  const togglePost = (id: number) => {
    setIdPost((prevId) => (prevId === id ? null : id));
  };

  return (
    <AccordionContext.Provider value={{ idPost, togglePost }}>
      {children}
    </AccordionContext.Provider>
  );
};

const AccordionItem = ({ id, title, body }: IAccordionItem) => {
  const context = useContext(AccordionContext);
  if (!context)
    throw new Error("Accordion.Item must be used inside <Accordion>");

  const isActiveId = context.idPost === id;

  return (
    <div
      style={{
        width: "90vw",
        display: "flex",
        rowGap: "5px",
        flexDirection: "column",
        border: "1px solid black",
      }}
    >
      <button 
      style={{backgroundColor: "grey", height: "40px"}}
      onClick={() => context.togglePost(id)}>
        {title} <span>{isActiveId ? "-" : "+"}</span>
      </button>
      <div >{isActiveId && body}</div>
    </div>
  );
};

export const Accordion = AccordionBase as AccordionComponent;
Accordion.Item = AccordionItem;
