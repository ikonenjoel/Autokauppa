import { useState, type ChangeEvent } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { updateCar } from "../api";
import { type Car, type NewCar } from "../types";
import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  TextField,
} from "@mui/material";

interface EditCarProps {
  carData: Car;
}

export default function EditCar({ carData }: EditCarProps) {
  const [open, setOpen] = useState(false);
  const [car, setCar] = useState<NewCar>({
    brand: carData.brand,
    model: carData.model,
    color: carData.color,
    fuel: carData.fuel,
    modelYear: carData.modelYear,
    price: carData.price,
  });

  const queryClient = useQueryClient();

  const { mutate } = useMutation({
    mutationFn: updateCar,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["cars"] });
      setOpen(false);
    },
  });

  const handleClickOpen = () => {
    setCar({
      brand: carData.brand,
      model: carData.model,
      color: carData.color,
      fuel: carData.fuel,
      modelYear: carData.modelYear,
      price: carData.price,
    });
    setOpen(true);
  };

  const handleClose = () => setOpen(false);

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    const isNumberField = name === "modelYear" || name === "price";
    setCar({ ...car, [name]: isNumberField ? Number(value) : value });
  };

  const handleSave = () =>
    mutate({ url: carData._links.self.href, updatedCar: car });

  return (
    <>
      <Button size="small" onClick={handleClickOpen}>
        EDIT
      </Button>
      <Dialog open={open} onClose={handleClose}>
        <DialogTitle>Edit Car</DialogTitle>
        <DialogContent>
          <TextField
            margin="dense"
            name="brand"
            value={car.brand}
            onChange={handleChange}
            label="Brand"
            fullWidth
            variant="standard"
          />
          <TextField
            margin="dense"
            name="model"
            value={car.model}
            onChange={handleChange}
            label="Model"
            fullWidth
            variant="standard"
          />
          <TextField
            margin="dense"
            name="color"
            value={car.color}
            onChange={handleChange}
            label="Color"
            fullWidth
            variant="standard"
          />
          <TextField
            margin="dense"
            name="fuel"
            value={car.fuel}
            onChange={handleChange}
            label="Fuel"
            fullWidth
            variant="standard"
          />
          <TextField
            margin="dense"
            name="modelYear"
            type="number"
            value={car.modelYear || ""}
            onChange={handleChange}
            label="Year"
            fullWidth
            variant="standard"
          />
          <TextField
            margin="dense"
            name="price"
            type="number"
            value={car.price || ""}
            onChange={handleChange}
            label="Price"
            fullWidth
            variant="standard"
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={handleClose}>CANCEL</Button>
          <Button onClick={handleSave}>SAVE</Button>
        </DialogActions>
      </Dialog>
    </>
  );
}
