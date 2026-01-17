import axios from "axios";
import type { Movie } from "../types/Movie";

const API_KEY = "12e24efc";
const BASE_URL = "https://www.omdbapi.com/";

export async function fetchMovie(title: string): Promise<Movie> {
  const response = await axios.get(BASE_URL, {
    params: {
      apikey: API_KEY,
      t: title
    }
  });

  if (response.data.Response === "False") {
    throw new Error(response.data.Error);
  }

  return response.data;
}
