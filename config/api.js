import { API_URL } from "../../config/api";

await fetch(`${API_URL}/career`, {
  method: "POST",
  body: data,
});

export const API_URL =
  import.meta.env.VITE_API_URL ||
  "http://localhost:5000/api";