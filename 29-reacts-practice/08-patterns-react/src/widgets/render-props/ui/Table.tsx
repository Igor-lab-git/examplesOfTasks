"use client";
import { ReactNode } from "react";

interface ITable<T> {
  data: T[];
  renderHeader: () => ReactNode;
  renderRow: (item: T) => ReactNode;
}

export const Table = <T extends { id: number }>({
  data,
  renderHeader,
  renderRow,
}: ITable<T>) => {
  return (
    <>
      <table style={{ width: "100%", backgroundColor: "pink" }}>
        <thead>
          <tr>{renderHeader()}</tr>
        </thead>
        <tbody>
          {data.map((item) => (
            <tr
              style={{ width: "100vw", backgroundColor: "green" }}
              key={item.id}
            >
              {renderRow(item)}
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
};
