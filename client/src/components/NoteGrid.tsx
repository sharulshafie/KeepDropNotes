import { NoteCard, type Note } from "./NoteCard";
import { BookmarkCard, type Bookmark } from "./BookmarkCard";

type Item = (Note & { type: "note" }) | (Bookmark & { type: "bookmark" });

interface NoteGridProps {
  items: Item[];
  onNoteClick?: (note: Note) => void;
  onBookmarkClick?: (bookmark: Bookmark) => void;
  onNotePin?: (noteId: string) => void;
  onNoteArchive?: (noteId: string) => void;
  onNoteLock?: (noteId: string) => void;
  onNoteDelete?: (noteId: string) => void;
  onNoteMoveToFolder?: (noteId: string) => void;
  onBookmarkOpen?: (bookmark: Bookmark) => void;
  onBookmarkDelete?: (bookmarkId: string) => void;
  onBookmarkMoveToFolder?: (bookmarkId: string) => void;
}

export function NoteGrid({
  items,
  onNoteClick,
  onBookmarkClick,
  onNotePin,
  onNoteArchive,
  onNoteLock,
  onNoteDelete,
  onNoteMoveToFolder,
  onBookmarkOpen,
  onBookmarkDelete,
  onBookmarkMoveToFolder,
}: NoteGridProps) {
  if (items.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-center">
        <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mb-4">
          <svg
            className="w-8 h-8 text-muted-foreground"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1.5}
              d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
            />
          </svg>
        </div>
        <h3 className="text-lg font-medium mb-1">No items yet</h3>
        <p className="text-sm text-muted-foreground max-w-sm">
          Create your first note or bookmark to get started. Use the buttons in the sidebar.
        </p>
      </div>
    );
  }

  const pinnedItems = items.filter((item) => item.type === "note" && item.isPinned);
  const unpinnedItems = items.filter((item) => !(item.type === "note" && item.isPinned));

  return (
    <div className="space-y-6">
      {pinnedItems.length > 0 && (
        <div className="space-y-3">
          <h3 className="text-xs font-medium text-muted-foreground uppercase tracking-wide px-1">
            Pinned
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {pinnedItems.map((item) => {
              if (item.type === "note") {
                return (
                  <NoteCard
                    key={item.id}
                    note={item}
                    onClick={() => onNoteClick?.(item)}
                    onPin={() => onNotePin?.(item.id)}
                    onArchive={() => onNoteArchive?.(item.id)}
                    onLock={() => onNoteLock?.(item.id)}
                    onDelete={() => onNoteDelete?.(item.id)}
                    onMoveToFolder={() => onNoteMoveToFolder?.(item.id)}
                  />
                );
              }
              return null;
            })}
          </div>
        </div>
      )}

      {unpinnedItems.length > 0 && (
        <div className="space-y-3">
          {pinnedItems.length > 0 && (
            <h3 className="text-xs font-medium text-muted-foreground uppercase tracking-wide px-1">
              Others
            </h3>
          )}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {unpinnedItems.map((item) => {
              if (item.type === "note") {
                return (
                  <NoteCard
                    key={item.id}
                    note={item}
                    onClick={() => onNoteClick?.(item)}
                    onPin={() => onNotePin?.(item.id)}
                    onArchive={() => onNoteArchive?.(item.id)}
                    onLock={() => onNoteLock?.(item.id)}
                    onDelete={() => onNoteDelete?.(item.id)}
                    onMoveToFolder={() => onNoteMoveToFolder?.(item.id)}
                  />
                );
              }
              return (
                <BookmarkCard
                  key={item.id}
                  bookmark={item}
                  onClick={() => onBookmarkClick?.(item)}
                  onOpen={() => onBookmarkOpen?.(item)}
                  onDelete={() => onBookmarkDelete?.(item.id)}
                  onMoveToFolder={() => onBookmarkMoveToFolder?.(item.id)}
                />
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
