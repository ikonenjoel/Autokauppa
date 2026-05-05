import { useState, type ChangeEvent } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { addCar } from "../api";
import { type NewCar } from "../types";
import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  TextField,
} from "@mui/material";

export default function AddCar() {
  const [open, setOpen] = useState(false);
  const [car, setCar] = useState<NewCar>({
    brand: "",
    model: "",
    color: "",
    fuel: "",
    modelYear: 0,
    price: 0,
  });

  const queryClient = useQueryClient();

  const { mutate } = useMutation({
    mutationFn: addCar,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["cars"] });
      handleClose();
    },
    onError: (error) => {
      console.error("Failed to save car:", error);
      alert("Saving failed, check console.");
    },
  });

  const handleClickOpen = () => setOpen(true);

  const handleClose = () => {
    setOpen(false);
    setCar({
      brand: "",
      model: "",
      color: "",
      fuel: "",
      modelYear: 0,
      price: 0,
    });
  };

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    const isNumberField = name === "modelYear" || name === "price";
    setCar({ ...car, [name]: isNumberField ? Number(value) : value });
  };

  const handleSave = () => {
    console.log("Tying to save car:", car);
    mutate(car);
  };

  return (
    <>
      <Button
        variant="outlined"
        onClick={handleClickOpen}
        style={{ margin: 10 }}
      >
        ADD CAR
      </Button>
      <Dialog open={open} onClose={handleClose}>
        <DialogTitle>New Car</DialogTitle>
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
            label="fuel"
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
