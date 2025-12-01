import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ExternalLink, MoreHorizontal, Trash2, FolderOpen, Link2, Globe } from "lucide-react";
import { TagBadge } from "./TagBadge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export interface Bookmark {
  id: string;
  title: string;
  url: string;
  description?: string;
  favicon?: string;
  folderId?: string;
  folderName?: string;
  tags: string[];
  savedAt: Date;
}

interface BookmarkCardProps {
  bookmark: Bookmark;
  onClick?: () => void;
  onOpen?: () => void;
  onDelete?: () => void;
  onMoveToFolder?: () => void;
}

export function BookmarkCard({
  bookmark,
  onClick,
  onOpen,
  onDelete,
  onMoveToFolder,
}: BookmarkCardProps) {
  const getDomain = (url: string) => {
    try {
      return new URL(url).hostname.replace("www.", "");
    } catch {
      return url;
    }
  };

  const formatDate = (date: Date) => {
    return new Intl.DateTimeFormat("en-US", {
      month: "short",
      day: "numeric",
    }).format(date);
  };

  return (
    <Card
      className="group hover-elevate cursor-pointer transition-all duration-150"
      onClick={onClick}
      data-testid={`bookmark-card-${bookmark.id}`}
    >
      <CardContent className="p-4">
        <div className="flex items-start gap-3">
          <div className="flex-shrink-0 w-10 h-10 rounded-md bg-muted flex items-center justify-center">
            {bookmark.favicon ? (
              <img src={bookmark.favicon} alt="" className="w-6 h-6" />
            ) : (
              <Globe className="w-5 h-5 text-muted-foreground" />
            )}
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between gap-2">
              <div className="min-w-0">
                <h3 className="font-medium text-sm leading-tight truncate">{bookmark.title}</h3>
                <div className="flex items-center gap-1 text-xs text-muted-foreground mt-0.5">
                  <Link2 className="h-3 w-3" />
                  <span className="truncate">{getDomain(bookmark.url)}</span>
                </div>
              </div>
              <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-7 w-7"
                  onClick={(e) => {
                    e.stopPropagation();
                    onOpen?.();
                  }}
                  data-testid={`button-open-bookmark-${bookmark.id}`}
                >
                  <ExternalLink className="h-4 w-4" />
                </Button>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild onClick={(e) => e.stopPropagation()}>
                    <Button variant="ghost" size="icon" className="h-7 w-7" data-testid={`button-bookmark-menu-${bookmark.id}`}>
                      <MoreHorizontal className="h-4 w-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" onClick={(e) => e.stopPropagation()}>
                    <DropdownMenuItem onClick={onOpen}>
                      <ExternalLink className="h-4 w-4 mr-2" />
                      Open link
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={onMoveToFolder}>
                      <FolderOpen className="h-4 w-4 mr-2" />
                      Move to folder
                    </DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem onClick={onDelete} className="text-destructive">
                      <Trash2 className="h-4 w-4 mr-2" />
                      Delete
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            </div>
            {bookmark.description && (
              <p className="text-xs text-muted-foreground mt-2 line-clamp-2">
                {bookmark.description}
              </p>
            )}
            <div className="flex flex-wrap items-center justify-between gap-2 mt-3">
              <div className="flex flex-wrap gap-1">
                {bookmark.tags.slice(0, 2).map((tag) => (
                  <TagBadge key={tag} name={tag} />
                ))}
              </div>
              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                {bookmark.folderName && (
                  <span className="flex items-center gap-1">
                    <FolderOpen className="h-3 w-3" />
                    {bookmark.folderName}
                  </span>
                )}
                <span>{formatDate(bookmark.savedAt)}</span>
              </div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
