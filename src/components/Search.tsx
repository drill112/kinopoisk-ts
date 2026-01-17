import { useState } from "react";

interface Props {
  onSearch: (title: string) => void;
}

function Search({ onSearch }: Props) {
  const [value, setValue] = useState("");

  return (
    <div className="search">
      <input
        placeholder="Введите название фильма"
        value={value}
        onChange={e => setValue(e.target.value)}
      />
      <button onClick={() => onSearch(value)}>Поиск</button>
    </div>
  );
}

export default Search;
