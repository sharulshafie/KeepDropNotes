import { Button } from "@/components/ui/button";
import { TagBadge } from "./TagBadge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuCheckboxItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Filter, Tag, FolderOpen, Calendar, FileText, Bookmark, X } from "lucide-react";

export interface FilterState {
  tags: string[];
  folderId?: string;
  folderName?: string;
  type: "all" | "notes" | "bookmarks";
  showArchived: boolean;
  showLocked: boolean;
}

interface FilterBarProps {
  filters: FilterState;
  availableTags: string[];
  onFilterChange: (filters: FilterState) => void;
  onClearFilters: () => void;
}

export function FilterBar({
  filters,
  availableTags,
  onFilterChange,
  onClearFilters,
}: FilterBarProps) {
  const hasActiveFilters =
    filters.tags.length > 0 ||
    filters.folderId ||
    filters.type !== "all" ||
    filters.showArchived ||
    filters.showLocked;

  const toggleTag = (tag: string) => {
    const newTags = filters.tags.includes(tag)
      ? filters.tags.filter((t) => t !== tag)
      : [...filters.tags, tag];
    onFilterChange({ ...filters, tags: newTags });
  };

  return (
    <div className="flex flex-wrap items-center gap-2">
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="outline" size="sm" className="gap-2" data-testid="button-filter-type">
            <FileText className="h-4 w-4" />
            {filters.type === "all" ? "All items" : filters.type === "notes" ? "Notes" : "Bookmarks"}
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent>
          <DropdownMenuCheckboxItem
            checked={filters.type === "all"}
            onCheckedChange={() => onFilterChange({ ...filters, type: "all" })}
          >
            All items
          </DropdownMenuCheckboxItem>
          <DropdownMenuCheckboxItem
            checked={filters.type === "notes"}
            onCheckedChange={() => onFilterChange({ ...filters, type: "notes" })}
          >
            <FileText className="h-4 w-4 mr-2" />
            Notes only
          </DropdownMenuCheckboxItem>
          <DropdownMenuCheckboxItem
            checked={filters.type === "bookmarks"}
            onCheckedChange={() => onFilterChange({ ...filters, type: "bookmarks" })}
          >
            <Bookmark className="h-4 w-4 mr-2" />
            Bookmarks only
          </DropdownMenuCheckboxItem>
        </DropdownMenuContent>
      </DropdownMenu>

      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="outline" size="sm" className="gap-2" data-testid="button-filter-tags">
            <Tag className="h-4 w-4" />
            Tags
            {filters.tags.length > 0 && (
              <span className="bg-primary text-primary-foreground text-xs rounded-full px-1.5">
                {filters.tags.length}
              </span>
            )}
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent className="w-48">
          <DropdownMenuLabel>Filter by tags</DropdownMenuLabel>
          <DropdownMenuSeparator />
          {availableTags.map((tag) => (
            <DropdownMenuCheckboxItem
              key={tag}
              checked={filters.tags.includes(tag)}
              onCheckedChange={() => toggleTag(tag)}
            >
              {tag}
            </DropdownMenuCheckboxItem>
          ))}
        </DropdownMenuContent>
      </DropdownMenu>

      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="outline" size="sm" className="gap-2" data-testid="button-filter-more">
            <Filter className="h-4 w-4" />
            More filters
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent>
          <DropdownMenuCheckboxItem
            checked={filters.showArchived}
            onCheckedChange={(checked) =>
              onFilterChange({ ...filters, showArchived: checked })
            }
          >
            Show archived
          </DropdownMenuCheckboxItem>
          <DropdownMenuCheckboxItem
            checked={filters.showLocked}
            onCheckedChange={(checked) =>
              onFilterChange({ ...filters, showLocked: checked })
            }
          >
            Show locked only
          </DropdownMenuCheckboxItem>
        </DropdownMenuContent>
      </DropdownMenu>

      {hasActiveFilters && (
        <>
          <div className="h-4 w-px bg-border" />
          <div className="flex flex-wrap gap-1">
            {filters.tags.map((tag) => (
              <TagBadge
                key={tag}
                name={tag}
                removable
                onRemove={() => toggleTag(tag)}
              />
            ))}
            {filters.folderName && (
              <TagBadge
                name={filters.folderName}
                removable
                onRemove={() => onFilterChange({ ...filters, folderId: undefined, folderName: undefined })}
              />
            )}
            {filters.showArchived && (
              <TagBadge
                name="Archived"
                removable
                onRemove={() => onFilterChange({ ...filters, showArchived: false })}
              />
            )}
            {filters.showLocked && (
              <TagBadge
                name="Locked"
                removable
                onRemove={() => onFilterChange({ ...filters, showLocked: false })}
              />
            )}
          </div>
          <Button
            variant="ghost"
            size="sm"
            onClick={onClearFilters}
            className="gap-1 text-muted-foreground"
            data-testid="button-clear-filters"
          >
            <X className="h-3 w-3" />
            Clear all
          </Button>
        </>
      )}
    </div>
  );
}
