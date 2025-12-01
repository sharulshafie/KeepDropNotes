import { useState } from "react";
import { FilterBar, type FilterState } from "../FilterBar";

const availableTags = ["Work", "Personal", "Ideas", "Important", "Research"];

export default function FilterBarExample() {
  const [filters, setFilters] = useState<FilterState>({
    tags: ["Work"],
    type: "notes",
    showArchived: false,
    showLocked: false,
  });

  return (
    <div className="w-full">
      <FilterBar
        filters={filters}
        availableTags={availableTags}
        onFilterChange={setFilters}
        onClearFilters={() => setFilters({ tags: [], type: "all", showArchived: false, showLocked: false })}
      />
    </div>
  );
}
