import { Badge } from "@/components/ui/badge";
import { X } from "lucide-react";

interface TagBadgeProps {
  name: string;
  count?: number;
  color?: string;
  removable?: boolean;
  onRemove?: () => void;
  onClick?: () => void;
  selected?: boolean;
}

const tagColors: Record<string, string> = {
  work: "bg-blue-500/20 text-blue-700 dark:text-blue-300",
  personal: "bg-green-500/20 text-green-700 dark:text-green-300",
  ideas: "bg-yellow-500/20 text-yellow-700 dark:text-yellow-300",
  important: "bg-red-500/20 text-red-700 dark:text-red-300",
  research: "bg-purple-500/20 text-purple-700 dark:text-purple-300",
  default: "bg-muted text-muted-foreground",
};

export function TagBadge({
  name,
  count,
  color,
  removable = false,
  onRemove,
  onClick,
  selected = false,
}: TagBadgeProps) {
  const colorClass = color || tagColors[name.toLowerCase()] || tagColors.default;

  return (
    <Badge
      variant="secondary"
      className={`${colorClass} ${selected ? "ring-2 ring-primary" : ""} ${onClick ? "cursor-pointer" : ""} gap-1 text-xs font-medium`}
      onClick={onClick}
      data-testid={`tag-${name.toLowerCase()}`}
    >
      <span>{name}</span>
      {count !== undefined && (
        <span className="text-muted-foreground">({count})</span>
      )}
      {removable && onRemove && (
        <X
          className="h-3 w-3 cursor-pointer hover:text-foreground"
          onClick={(e) => {
            e.stopPropagation();
            onRemove();
          }}
          data-testid={`button-remove-tag-${name.toLowerCase()}`}
        />
      )}
    </Badge>
  );
}
