import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  AppBar,
  Toolbar,
  Typography,
  CssBaseline,
  Container,
} from "@mui/material";
import CarList from "./components/CarList";

const queryClient = new QueryClient();

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      {/* CSSBaseline used to make sure browser defaults do not interefere */}
      <CssBaseline />

      <AppBar position="static">
        <Toolbar>
          <Typography variant="h6">Car Shop</Typography>
        </Toolbar>
      </AppBar>

      <Container maxWidth="xl" style={{ marginTop: "30px" }}>
        <CarList />
      </Container>
    </QueryClientProvider>
  );
}
