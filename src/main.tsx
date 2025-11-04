/**
 * Campus Rental Finder - Main Entry Point
 * 
 * 👻 Built by Freddy (Ghost) Mbithi
 * 🔥 Bringing campus housing into the digital age
 * 
 * @author Fredrick "Freddy" Mbithi <fredrickmbithi@gmail.com>
 * @see https://github.com/FredrickMbithi/campus-rental-finder
 */

import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import "./index.css";
import { AuthProvider } from "@/hooks/useAuth";
import "./FREDDY_WAS_HERE"; // 👻 Ghost's Easter egg!

createRoot(document.getElementById("root")!).render(
  <AuthProvider>
    <App />
  </AuthProvider>
);
