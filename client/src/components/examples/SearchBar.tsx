import { useState } from "react";
import { SearchBar } from "../SearchBar";

export default function SearchBarExample() {
  const [value, setValue] = useState("");

  return (
    <div className="w-96">
      <SearchBar
        value={value}
        onChange={setValue}
        placeholder="Search notes and bookmarks..."
      />
    </div>
  );
}
