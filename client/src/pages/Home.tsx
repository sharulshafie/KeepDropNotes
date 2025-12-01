import { useState, useMemo } from "react";
import { SidebarProvider, SidebarTrigger, SidebarInset } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/AppSidebar";
import { SearchBar } from "@/components/SearchBar";
import { FilterBar, type FilterState } from "@/components/FilterBar";
import { NoteGrid } from "@/components/NoteGrid";
import { NoteEditor } from "@/components/NoteEditor";
import { BookmarkEditor } from "@/components/BookmarkEditor";
import { LockModal } from "@/components/LockModal";
import { CreateFolderDialog } from "@/components/CreateFolderDialog";
import { ThemeToggle } from "@/components/ThemeToggle";
import type { Note } from "@/components/NoteCard";
import type { Bookmark } from "@/components/BookmarkCard";
import type { FolderItem } from "@/components/FolderTree";
import { useToast } from "@/hooks/use-toast";

// todo: remove mock functionality - sample data for prototype
const mockFolders: FolderItem[] = [
  {
    id: "1",
    name: "Work",
    isLocked: false,
    itemCount: 5,
    children: [
      { id: "1-1", name: "Projects", isLocked: false, itemCount: 3 },
      { id: "1-2", name: "Meetings", isLocked: false, itemCount: 2 },
    ],
  },
  {
    id: "2",
    name: "Personal",
    isLocked: false,
    itemCount: 8,
    children: [
      { id: "2-1", name: "Health", isLocked: true, itemCount: 2 },
      { id: "2-2", name: "Finance", isLocked: true, itemCount: 3 },
    ],
  },
  { id: "3", name: "Ideas", isLocked: false, itemCount: 4 },
  { id: "4", name: "Research", isLocked: false, itemCount: 6 },
];

// todo: remove mock functionality
const mockTags = [
  { name: "Work", count: 12 },
  { name: "Personal", count: 8 },
  { name: "Ideas", count: 5 },
  { name: "Important", count: 3 },
  { name: "Research", count: 7 },
];

// todo: remove mock functionality
const mockNotes: Note[] = [
  {
    id: "n1",
    title: "Project Planning",
    content: "Key milestones for Q1:\n\n1. Complete design review\n2. Finalize API specifications\n3. Begin frontend development\n4. Set up CI/CD pipeline\n\nRemember to schedule weekly standups with the team.",
    isPinned: true,
    isArchived: false,
    isLocked: false,
    tags: ["Work", "Important"],
    folderId: "1-1",
    folderName: "Projects",
    updatedAt: new Date(Date.now() - 1000 * 60 * 30),
  },
  {
    id: "n2",
    title: "Book Recommendations",
    content: "Books to read this year:\n\n- Atomic Habits by James Clear\n- Deep Work by Cal Newport\n- The Psychology of Money\n- Thinking, Fast and Slow",
    isPinned: false,
    isArchived: false,
    isLocked: false,
    tags: ["Personal", "Ideas"],
    updatedAt: new Date(Date.now() - 1000 * 60 * 60 * 2),
  },
  {
    id: "n3",
    title: "Private Notes",
    content: "This content is locked and cannot be viewed without the password.",
    isPinned: false,
    isArchived: false,
    isLocked: true,
    tags: ["Personal"],
    folderId: "2-1",
    folderName: "Health",
    updatedAt: new Date(Date.now() - 1000 * 60 * 60 * 24),
  },
  {
    id: "n4",
    title: "Meeting Notes - Team Sync",
    content: "Discussed sprint progress and blockers. Action items:\n\n- Review PR #234\n- Update documentation\n- Schedule demo with stakeholders\n\nNext meeting: Friday 3pm",
    isPinned: true,
    isArchived: false,
    isLocked: false,
    tags: ["Work"],
    folderId: "1-2",
    folderName: "Meetings",
    updatedAt: new Date(Date.now() - 1000 * 60 * 60 * 4),
  },
  {
    id: "n5",
    title: "Recipe: Pasta Carbonara",
    content: "Ingredients:\n- 400g spaghetti\n- 200g pancetta\n- 4 egg yolks\n- 100g pecorino cheese\n- Black pepper\n\nCook pasta al dente, fry pancetta until crispy...",
    isPinned: false,
    isArchived: false,
    isLocked: false,
    tags: ["Personal"],
    updatedAt: new Date(Date.now() - 1000 * 60 * 60 * 48),
  },
];

// todo: remove mock functionality
const mockBookmarks: Bookmark[] = [
  {
    id: "b1",
    title: "React Documentation",
    url: "https://react.dev",
    description: "The official React documentation with guides, tutorials, and API reference.",
    tags: ["Research", "Work"],
    folderId: "4",
    folderName: "Research",
    savedAt: new Date(Date.now() - 1000 * 60 * 60 * 12),
  },
  {
    id: "b2",
    title: "Tailwind CSS",
    url: "https://tailwindcss.com",
    description: "A utility-first CSS framework for rapid UI development.",
    tags: ["Work", "Research"],
    savedAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 2),
  },
  {
    id: "b3",
    title: "GitHub - shadcn/ui",
    url: "https://github.com/shadcn/ui",
    description: "Beautifully designed components built with Radix UI and Tailwind CSS.",
    tags: ["Research"],
    folderId: "4",
    folderName: "Research",
    savedAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 3),
  },
];

const availableTags = ["Work", "Personal", "Ideas", "Important", "Research"];

export default function Home() {
  const { toast } = useToast();
  
  // State
  const [notes, setNotes] = useState<Note[]>(mockNotes);
  const [bookmarks, setBookmarks] = useState<Bookmark[]>(mockBookmarks);
  const [folders, setFolders] = useState<FolderItem[]>(mockFolders);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedFolderId, setSelectedFolderId] = useState<string | undefined>();
  const [selectedFilter, setSelectedFilter] = useState("all");
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [filters, setFilters] = useState<FilterState>({
    tags: [],
    type: "all",
    showArchived: false,
    showLocked: false,
  });
  
  // Editor state
  const [editingNote, setEditingNote] = useState<Note | undefined>();
  const [editingBookmark, setEditingBookmark] = useState<Bookmark | undefined>();
  const [isCreatingNote, setIsCreatingNote] = useState(false);
  const [isCreatingBookmark, setIsCreatingBookmark] = useState(false);
  
  // Modal state
  const [lockModalOpen, setLockModalOpen] = useState(false);
  const [lockModalMode, setLockModalMode] = useState<"lock" | "unlock">("lock");
  const [lockingItemId, setLockingItemId] = useState<string | undefined>();
  const [createFolderOpen, setCreateFolderOpen] = useState(false);
  const [createFolderParentId, setCreateFolderParentId] = useState<string | undefined>();

  // Combine and filter items
  const filteredItems = useMemo(() => {
    let items: ((Note & { type: "note" }) | (Bookmark & { type: "bookmark" }))[] = [
      ...notes.map((n) => ({ ...n, type: "note" as const })),
      ...bookmarks.map((b) => ({ ...b, type: "bookmark" as const })),
    ];

    // Apply search
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      items = items.filter((item) => {
        if (item.type === "note") {
          return (
            item.title.toLowerCase().includes(query) ||
            item.content.toLowerCase().includes(query)
          );
        }
        return (
          item.title.toLowerCase().includes(query) ||
          item.url.toLowerCase().includes(query) ||
          item.description?.toLowerCase().includes(query)
        );
      });
    }

    // Apply folder filter
    if (selectedFolderId) {
      items = items.filter((item) => item.folderId === selectedFolderId);
    }

    // Apply type filter
    if (selectedFilter === "notes") {
      items = items.filter((item) => item.type === "note");
    } else if (selectedFilter === "bookmarks") {
      items = items.filter((item) => item.type === "bookmark");
    } else if (selectedFilter === "pinned") {
      items = items.filter((item) => item.type === "note" && item.isPinned);
    } else if (selectedFilter === "archived") {
      items = items.filter((item) => item.type === "note" && item.isArchived);
    } else if (selectedFilter === "locked") {
      items = items.filter((item) => item.type === "note" && item.isLocked);
    } else if (selectedFilter === "recent") {
      const oneWeekAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000);
      items = items.filter((item) => {
        const date = item.type === "note" ? item.updatedAt : item.savedAt;
        return date > oneWeekAgo;
      });
    }

    // Apply tag filter
    if (selectedTags.length > 0) {
      items = items.filter((item) =>
        selectedTags.some((tag) => item.tags.includes(tag))
      );
    }

    // Apply additional filters
    if (filters.tags.length > 0) {
      items = items.filter((item) =>
        filters.tags.some((tag) => item.tags.includes(tag))
      );
    }

    if (!filters.showArchived) {
      items = items.filter((item) => !(item.type === "note" && item.isArchived));
    }

    if (filters.showLocked) {
      items = items.filter((item) => item.type === "note" && item.isLocked);
    }

    // Sort: pinned first, then by date
    items.sort((a, b) => {
      if (a.type === "note" && b.type === "note") {
        if (a.isPinned && !b.isPinned) return -1;
        if (!a.isPinned && b.isPinned) return 1;
      }
      const dateA = a.type === "note" ? a.updatedAt : a.savedAt;
      const dateB = b.type === "note" ? b.updatedAt : b.savedAt;
      return dateB.getTime() - dateA.getTime();
    });

    return items;
  }, [notes, bookmarks, searchQuery, selectedFolderId, selectedFilter, selectedTags, filters]);

  // Handlers
  const handleCreateNote = () => {
    setEditingNote(undefined);
    setIsCreatingNote(true);
    setIsCreatingBookmark(false);
    setEditingBookmark(undefined);
  };

  const handleCreateBookmark = () => {
    setEditingBookmark(undefined);
    setIsCreatingBookmark(true);
    setIsCreatingNote(false);
    setEditingNote(undefined);
  };

  const handleNoteClick = (note: Note) => {
    setEditingNote(note);
    setIsCreatingNote(false);
    setIsCreatingBookmark(false);
    setEditingBookmark(undefined);
  };

  const handleBookmarkClick = (bookmark: Bookmark) => {
    setEditingBookmark(bookmark);
    setIsCreatingBookmark(false);
    setIsCreatingNote(false);
    setEditingNote(undefined);
  };

  const handleSaveNote = (noteData: Partial<Note>) => {
    if (noteData.id) {
      setNotes((prev) =>
        prev.map((n) =>
          n.id === noteData.id ? { ...n, ...noteData, updatedAt: new Date() } : n
        )
      );
      toast({ title: "Note updated", description: "Your changes have been saved." });
    } else {
      const newNote: Note = {
        id: `n${Date.now()}`,
        title: noteData.title || "Untitled",
        content: noteData.content || "",
        isPinned: false,
        isArchived: false,
        isLocked: false,
        tags: noteData.tags || [],
        folderId: noteData.folderId,
        updatedAt: new Date(),
      };
      setNotes((prev) => [newNote, ...prev]);
      toast({ title: "Note created", description: "Your new note has been saved." });
    }
    setEditingNote(undefined);
    setIsCreatingNote(false);
  };

  const handleSaveBookmark = (bookmarkData: Partial<Bookmark>) => {
    if (bookmarkData.id) {
      setBookmarks((prev) =>
        prev.map((b) => (b.id === bookmarkData.id ? { ...b, ...bookmarkData } : b))
      );
      toast({ title: "Bookmark updated", description: "Your changes have been saved." });
    } else {
      const newBookmark: Bookmark = {
        id: `b${Date.now()}`,
        title: bookmarkData.title || bookmarkData.url || "Untitled",
        url: bookmarkData.url || "",
        description: bookmarkData.description,
        tags: bookmarkData.tags || [],
        folderId: bookmarkData.folderId,
        savedAt: new Date(),
      };
      setBookmarks((prev) => [newBookmark, ...prev]);
      toast({ title: "Bookmark saved", description: "Your new bookmark has been added." });
    }
    setEditingBookmark(undefined);
    setIsCreatingBookmark(false);
  };

  const handleNotePin = (noteId: string) => {
    setNotes((prev) =>
      prev.map((n) => (n.id === noteId ? { ...n, isPinned: !n.isPinned } : n))
    );
  };

  const handleNoteArchive = (noteId: string) => {
    setNotes((prev) =>
      prev.map((n) => (n.id === noteId ? { ...n, isArchived: !n.isArchived } : n))
    );
    toast({ title: "Note archived", description: "The note has been moved to archive." });
  };

  const handleNoteLock = (noteId: string) => {
    const note = notes.find((n) => n.id === noteId);
    if (note) {
      setLockingItemId(noteId);
      setLockModalMode(note.isLocked ? "unlock" : "lock");
      setLockModalOpen(true);
    }
  };

  const handleLockConfirm = (password: string, scope: string) => {
    if (lockingItemId) {
      setNotes((prev) =>
        prev.map((n) =>
          n.id === lockingItemId ? { ...n, isLocked: lockModalMode === "lock" } : n
        )
      );
      toast({
        title: lockModalMode === "lock" ? "Note locked" : "Note unlocked",
        description: lockModalMode === "lock" 
          ? "Your note is now protected." 
          : "Your note is now accessible.",
      });
    }
    setLockModalOpen(false);
    setLockingItemId(undefined);
  };

  const handleNoteDelete = (noteId: string) => {
    setNotes((prev) => prev.filter((n) => n.id !== noteId));
    toast({ title: "Note deleted", description: "The note has been permanently deleted." });
  };

  const handleBookmarkOpen = (bookmark: Bookmark) => {
    window.open(bookmark.url, "_blank");
  };

  const handleBookmarkDelete = (bookmarkId: string) => {
    setBookmarks((prev) => prev.filter((b) => b.id !== bookmarkId));
    toast({ title: "Bookmark deleted", description: "The bookmark has been removed." });
  };

  const handleCreateFolder = (parentId?: string) => {
    setCreateFolderParentId(parentId);
    setCreateFolderOpen(true);
  };

  const handleFolderCreate = (name: string) => {
    const newFolder: FolderItem = {
      id: `f${Date.now()}`,
      name,
      isLocked: false,
      itemCount: 0,
    };

    if (createFolderParentId) {
      setFolders((prev) =>
        prev.map((f) => {
          if (f.id === createFolderParentId) {
            return { ...f, children: [...(f.children || []), newFolder] };
          }
          if (f.children) {
            return {
              ...f,
              children: f.children.map((c) =>
                c.id === createFolderParentId
                  ? { ...c, children: [...(c.children || []), newFolder] }
                  : c
              ),
            };
          }
          return f;
        })
      );
    } else {
      setFolders((prev) => [...prev, newFolder]);
    }
    toast({ title: "Folder created", description: `"${name}" has been created.` });
  };

  const handleSelectTag = (tag: string) => {
    setSelectedTags((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]
    );
  };

  const handleClearFilters = () => {
    setFilters({
      tags: [],
      type: "all",
      showArchived: false,
      showLocked: false,
    });
    setSelectedTags([]);
  };

  const closeEditor = () => {
    setEditingNote(undefined);
    setEditingBookmark(undefined);
    setIsCreatingNote(false);
    setIsCreatingBookmark(false);
  };

  const showEditor = editingNote || editingBookmark || isCreatingNote || isCreatingBookmark;

  const sidebarStyle = {
    "--sidebar-width": "18rem",
    "--sidebar-width-icon": "3rem",
  } as React.CSSProperties;

  const getFilterTitle = () => {
    if (selectedFolderId) {
      const findFolder = (items: FolderItem[]): string | undefined => {
        for (const item of items) {
          if (item.id === selectedFolderId) return item.name;
          if (item.children) {
            const found = findFolder(item.children);
            if (found) return found;
          }
        }
      };
      return findFolder(folders) || "Folder";
    }
    const filter = {
      all: "All Items",
      notes: "Notes",
      bookmarks: "Bookmarks",
      pinned: "Pinned",
      archived: "Archived",
      locked: "Locked",
      recent: "Recent",
    }[selectedFilter];
    return filter || "All Items";
  };

  return (
    <SidebarProvider style={sidebarStyle}>
      <div className="flex h-screen w-full">
        <AppSidebar
          folders={folders}
          tags={mockTags}
          selectedFolderId={selectedFolderId}
          selectedFilter={selectedFilter}
          onSelectFolder={setSelectedFolderId}
          onSelectFilter={setSelectedFilter}
          onSelectTag={handleSelectTag}
          onCreateNote={handleCreateNote}
          onCreateBookmark={handleCreateBookmark}
          onCreateFolder={handleCreateFolder}
          selectedTags={selectedTags}
        />

        <SidebarInset className="flex flex-col flex-1">
          <header className="flex items-center justify-between gap-4 p-4 border-b sticky top-0 bg-background z-10">
            <div className="flex items-center gap-2">
              <SidebarTrigger data-testid="button-sidebar-toggle" />
              <h1 className="text-xl font-semibold">{getFilterTitle()}</h1>
            </div>
            <div className="flex items-center gap-2 flex-1 max-w-2xl">
              <SearchBar
                value={searchQuery}
                onChange={setSearchQuery}
                className="flex-1"
              />
              <ThemeToggle />
            </div>
          </header>

          <div className="flex flex-1 overflow-hidden">
            <main className="flex-1 overflow-y-auto p-6">
              <div className="mb-6">
                <FilterBar
                  filters={filters}
                  availableTags={availableTags}
                  onFilterChange={setFilters}
                  onClearFilters={handleClearFilters}
                />
              </div>
              <NoteGrid
                items={filteredItems}
                onNoteClick={handleNoteClick}
                onBookmarkClick={handleBookmarkClick}
                onNotePin={handleNotePin}
                onNoteArchive={handleNoteArchive}
                onNoteLock={handleNoteLock}
                onNoteDelete={handleNoteDelete}
                onBookmarkOpen={handleBookmarkOpen}
                onBookmarkDelete={handleBookmarkDelete}
              />
            </main>

            {showEditor && (
              <aside className="w-96 border-l flex-shrink-0 overflow-hidden">
                {(editingNote || isCreatingNote) && (
                  <NoteEditor
                    note={editingNote}
                    folders={folders}
                    availableTags={availableTags}
                    onSave={handleSaveNote}
                    onClose={closeEditor}
                    onPin={editingNote ? () => handleNotePin(editingNote.id) : undefined}
                    onLock={editingNote ? () => handleNoteLock(editingNote.id) : undefined}
                    onArchive={editingNote ? () => handleNoteArchive(editingNote.id) : undefined}
                  />
                )}
                {(editingBookmark || isCreatingBookmark) && (
                  <BookmarkEditor
                    bookmark={editingBookmark}
                    folders={folders}
                    availableTags={availableTags}
                    onSave={handleSaveBookmark}
                    onClose={closeEditor}
                  />
                )}
              </aside>
            )}
          </div>
        </SidebarInset>
      </div>

      <LockModal
        isOpen={lockModalOpen}
        onClose={() => setLockModalOpen(false)}
        onLock={handleLockConfirm}
        mode={lockModalMode}
        itemName="Note"
        showScopeOptions
      />

      <CreateFolderDialog
        isOpen={createFolderOpen}
        onClose={() => setCreateFolderOpen(false)}
        onCreate={handleFolderCreate}
      />
    </SidebarProvider>
  );
}
