import { type Car, type NewCar } from "./types";

const API_URL = "https://car-rest-service-carshop.2.rahtiapp.fi/cars";

export const fetchCars = async () => {
  const response = await fetch(API_URL);
  if (!response.ok) throw new Error("Network response not ok.");
  return response.json();
};

export const addCar = async (newCar: NewCar): Promise<Car> => {
  const response = await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(newCar),
  });
  if (!response.ok) throw new Error("Error adding car");
  return response.json();
};

export const deleteCar = async (url: string): Promise<void> => {
  const response = await fetch(url, { method: "DELETE" });
  if (!response.ok) throw new Error("Error deleting car");
};

export const updateCar = async ({
  url,
  updatedCar,
}: {
  url: string;
  updatedCar: NewCar;
}): Promise<Car> => {
  const response = await fetch(url, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(updatedCar),
  });
  if (!response.ok) throw new Error("Error updating car");
  return response.json();
};
