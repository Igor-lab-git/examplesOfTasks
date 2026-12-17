"use client";
import { Table } from "./Table";

export interface IUser {
  id: number;
  name: string;
  age: number;
}

export interface ICar {
  id: number;
  brand: string;
  model: string;
  year: number;
}

const USERS_LIST: IUser[] = [
  { id: 1, name: "JENNA", age: 24 },
  { id: 2, name: "IGOR", age: 37 },
  { id: 3, name: "EMMA", age: 23 },
  { id: 4, name: "GARRI", age: 36 },
  { id: 5, name: "ENID", age: 24 },
];

const CAR_LIST: ICar[] = [
  { id: 1, brand: "BMW", model: "X5", year: 2020 },
  { id: 2, brand: "Tesla", model: "Model 3", year: 2021 },
  { id: 3, brand: "Audi", model: "Q7", year: 2023 },
  { id: 4, brand: "Lada", model: "Granta", year: 2026 },
  { id: 5, brand: "Volvo", model: "S50", year: 2025 },
];

const ListItems = () => {
  const renderUserHeader = () => {
    return (
      <>
        <th>ID</th>
        <th>Name</th>
        <th>Age</th>
      </>
    );
  };

  const renderUserRow = (user: IUser) => {
    return (
      <>
        <td data-label="ID">{user.id}</td>
        <td data-label="Name">{user.name}</td>
        <td data-label="age">{user.age}</td>
      </>
    );
  };

  const renderCarHeader = () => {
    return (
      <>
        <th>ID</th>
        <th>Brand</th>
        <th>Model</th>
        <th>Year</th>
      </>
    );
  };

  const renderCarRow = (car: ICar) => {
    return (
      <>
        <td data-label="ID">{car.id}</td>
        <td data-label="Brand">{car.brand}</td>
        <td data-label="Model">{car.model}</td>
        <td data-label="Year">{car.year}</td>
      </>
    );
  };

  return (
    <div>
      <h1>Таблица данных</h1>

      <h1>Users</h1>
      <Table
        data={USERS_LIST}
        renderHeader={renderUserHeader}
        renderRow={renderUserRow}
      />

      <h1>Cars</h1>
      <Table
        data={CAR_LIST}
        renderHeader={renderCarHeader}
        renderRow={renderCarRow}
      />
    </div>
  );
};

export default ListItems;
