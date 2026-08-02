import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter } from "react-router-dom";
import { ThemeProvider, CssBaseline } from "@mui/material";
import theme from "./theme/theme";
import {AuthProvider} from "./context/AuthContext.tsx";

const queryClient = new QueryClient();

createRoot(document.getElementById('root')!).render(
  <StrictMode>
      <ThemeProvider theme={theme}>
          <CssBaseline />

          <QueryClientProvider client={queryClient}>
              <BrowserRouter>
                  <AuthProvider>
                     <App />
                  </AuthProvider>
              </BrowserRouter>
          </QueryClientProvider>
      </ThemeProvider>
  </StrictMode>,
)
