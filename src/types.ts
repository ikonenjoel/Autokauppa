export interface Car {
  brand: string;
  model: string;
  color: string;
  fuel: string;
  modelYear: number;
  price: number;
  _links: {
    self: {
      href: string;
    };
  };
}

export type NewCar = Omit<Car, "_links">;
