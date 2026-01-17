import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { fetchMovie } from "./api/Movies";
import Search from "./components/Search";
import MovieCard from "./components/MovieCard";

function App() {
  const [title, setTitle] = useState("");

  const { data, error, isLoading } = useQuery({
    queryKey: ["movie", title],
    queryFn: () => fetchMovie(title),
    enabled: !!title
  });

  return (
    <div className="app">
      <h1>Кинопоиск</h1>
      <Search onSearch={setTitle} />

      {isLoading && <p>Загрузка...</p>}
      {error && <p>Фильм не найден</p>}
      {data && <MovieCard movie={data} />}
    </div>
  );
}

export default App;
