import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { fetchCars, deleteCar } from "../api";
import type { Car } from "../types";
import { AgGridReact } from "ag-grid-react";
{
  /*Project uses AG Grid instead of MUI X DataGrid because I'm more familiar with it and it offers better functionality for free users. If needed I can make it again with MUI X DataGrid. Rest is done with MUI theming.*/
}

// needs register to work
import {
  type ColDef,
  type ICellRendererParams,
  ModuleRegistry,
  AllCommunityModule,
} from "ag-grid-community";

import "ag-grid-community/styles/ag-grid.css";
import "ag-grid-community/styles/ag-theme-material.css";
import { Button } from "@mui/material";
import AddCar from "./AddCar";
import EditCar from "./EditCar";

// registering all community features to make the grid work.
ModuleRegistry.registerModules([AllCommunityModule]);

export default function CarList() {
  const queryClient = useQueryClient();

  const { data, isLoading, isError } = useQuery({
    queryKey: ["cars"],
    queryFn: fetchCars,
  });

  const deleteMutation = useMutation({
    mutationFn: deleteCar,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["cars"] }),
  });

  const handleDelete = (url: string) => {
    if (window.confirm("Delete car? ")) {
      deleteMutation.mutate(url);
    }
  };

  const [colDefs] = useState<ColDef<Car>[]>([
    { field: "brand", sortable: true, filter: true },
    { field: "model", sortable: true, filter: true },
    { field: "color", sortable: true, filter: true },
    { field: "fuel", sortable: true, filter: true },
    { field: "modelYear", headerName: "Year", sortable: true, filter: true },
    { field: "price", sortable: true, filter: true },
    {
      headerName: "",
      sortable: false,
      filter: false,
      width: 120,
      cellRenderer: (params: ICellRendererParams<Car>) => {
        if (params.data) {
          return <EditCar carData={params.data} />;
        }
        return null;
      },
    },
    {
      headerName: "",
      sortable: false,
      filter: false,
      width: 120,
      cellRenderer: (params: ICellRendererParams<Car>) => {
        if (params.data && params.data._links) {
          return (
            <Button
              size="small"
              color="error"
              onClick={() => handleDelete(params.data!._links.self.href)}
            >
              DELETE
            </Button>
          );
        }
        return null;
      },
    },
  ]);

  if (isLoading) return <div>Loading...</div>;
  if (isError) return <div>Error loading cars</div>;

  // used to extract data
  let gridData: Car[] = [];
  if (data) {
    if (Array.isArray(data)) {
      gridData = data;
    } else if (data.cars) {
      gridData = data.cars;
    } else if (data._embedded && data._embedded.cars) {
      gridData = data._embedded.cars;
    }
  }

  return (
    <>
      <AddCar />
      <div
        className="ag-theme-material"
        style={{
          height: "600px",
          width:
            "100%" /* border: "5px solid red" use in case nothing shows up to see if it is being rendered or not. */,
        }}
      >
        <AgGridReact
          rowData={gridData}
          columnDefs={colDefs}
          pagination={true}
          paginationPageSize={10}
        />
      </div>
    </>
  );
}
