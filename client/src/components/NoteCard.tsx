import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Pin, Lock, Archive, MoreHorizontal, Trash2, FolderOpen } from "lucide-react";
import { TagBadge } from "./TagBadge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export interface Note {
  id: string;
  title: string;
  content: string;
  isPinned: boolean;
  isArchived: boolean;
  isLocked: boolean;
  tags: string[];
  folderId?: string;
  folderName?: string;
  updatedAt: Date;
}

interface NoteCardProps {
  note: Note;
  onClick?: () => void;
  onPin?: () => void;
  onArchive?: () => void;
  onLock?: () => void;
  onDelete?: () => void;
  onMoveToFolder?: () => void;
}

export function NoteCard({
  note,
  onClick,
  onPin,
  onArchive,
  onLock,
  onDelete,
  onMoveToFolder,
}: NoteCardProps) {
  const formatDate = (date: Date) => {
    return new Intl.DateTimeFormat("en-US", {
      month: "short",
      day: "numeric",
      hour: "numeric",
      minute: "2-digit",
    }).format(date);
  };

  return (
    <Card
      className="group hover-elevate cursor-pointer transition-all duration-150"
      onClick={onClick}
      data-testid={`note-card-${note.id}`}
    >
      <CardHeader className="flex flex-row items-start justify-between gap-2 p-4 pb-2">
        <div className="flex-1 min-w-0">
          <h3 className="font-medium text-lg leading-tight truncate">{note.title}</h3>
          {note.folderName && (
            <p className="text-xs text-muted-foreground mt-1 flex items-center gap-1">
              <FolderOpen className="h-3 w-3" />
              {note.folderName}
            </p>
          )}
        </div>
        <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
          {note.isPinned && <Pin className="h-4 w-4 text-primary fill-primary" />}
          {note.isLocked && <Lock className="h-4 w-4 text-muted-foreground" />}
          <DropdownMenu>
            <DropdownMenuTrigger asChild onClick={(e) => e.stopPropagation()}>
              <Button variant="ghost" size="icon" className="h-7 w-7" data-testid={`button-note-menu-${note.id}`}>
                <MoreHorizontal className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" onClick={(e) => e.stopPropagation()}>
              <DropdownMenuItem onClick={onPin} data-testid={`button-pin-note-${note.id}`}>
                <Pin className="h-4 w-4 mr-2" />
                {note.isPinned ? "Unpin" : "Pin"}
              </DropdownMenuItem>
              <DropdownMenuItem onClick={onLock} data-testid={`button-lock-note-${note.id}`}>
                <Lock className="h-4 w-4 mr-2" />
                {note.isLocked ? "Unlock" : "Lock"}
              </DropdownMenuItem>
              <DropdownMenuItem onClick={onMoveToFolder} data-testid={`button-move-note-${note.id}`}>
                <FolderOpen className="h-4 w-4 mr-2" />
                Move to folder
              </DropdownMenuItem>
              <DropdownMenuItem onClick={onArchive} data-testid={`button-archive-note-${note.id}`}>
                <Archive className="h-4 w-4 mr-2" />
                {note.isArchived ? "Unarchive" : "Archive"}
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={onDelete} className="text-destructive" data-testid={`button-delete-note-${note.id}`}>
                <Trash2 className="h-4 w-4 mr-2" />
                Delete
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </CardHeader>
      <CardContent className="p-4 pt-0">
        {note.isLocked ? (
          <div className="flex items-center gap-2 text-muted-foreground py-4">
            <Lock className="h-5 w-5" />
            <span className="text-sm">This note is locked</span>
          </div>
        ) : (
          <p className="text-sm text-muted-foreground line-clamp-4 leading-relaxed">
            {note.content}
          </p>
        )}
      </CardContent>
      <CardFooter className="flex flex-wrap items-center justify-between gap-2 p-4 pt-0">
        <div className="flex flex-wrap gap-1">
          {note.tags.slice(0, 3).map((tag) => (
            <TagBadge key={tag} name={tag} />
          ))}
          {note.tags.length > 3 && (
            <span className="text-xs text-muted-foreground">+{note.tags.length - 3}</span>
          )}
        </div>
        <span className="text-xs text-muted-foreground">{formatDate(note.updatedAt)}</span>
      </CardFooter>
    </Card>
  );
}
