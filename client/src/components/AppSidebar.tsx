import { useState } from "react";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarFooter,
  SidebarSeparator,
} from "@/components/ui/sidebar";
import { Button } from "@/components/ui/button";
import { FolderTree, type FolderItem } from "./FolderTree";
import { TagBadge } from "./TagBadge";
import {
  FileText,
  Bookmark,
  Pin,
  Archive,
  Lock,
  Clock,
  Plus,
  Settings,
  StickyNote,
} from "lucide-react";

interface AppSidebarProps {
  folders: FolderItem[];
  tags: { name: string; count: number }[];
  selectedFolderId?: string;
  selectedFilter?: string;
  onSelectFolder: (folderId: string | undefined) => void;
  onSelectFilter: (filter: string) => void;
  onSelectTag: (tag: string) => void;
  onCreateNote: () => void;
  onCreateBookmark: () => void;
  onCreateFolder: (parentId?: string) => void;
  onRenameFolder?: (folderId: string) => void;
  onDeleteFolder?: (folderId: string) => void;
  onLockFolder?: (folderId: string) => void;
  selectedTags: string[];
}

const filterItems = [
  { id: "all", label: "All items", icon: FileText },
  { id: "notes", label: "Notes", icon: StickyNote },
  { id: "bookmarks", label: "Bookmarks", icon: Bookmark },
  { id: "pinned", label: "Pinned", icon: Pin },
  { id: "archived", label: "Archived", icon: Archive },
  { id: "locked", label: "Locked", icon: Lock },
  { id: "recent", label: "Recent", icon: Clock },
];

export function AppSidebar({
  folders,
  tags,
  selectedFolderId,
  selectedFilter = "all",
  onSelectFolder,
  onSelectFilter,
  onSelectTag,
  onCreateNote,
  onCreateBookmark,
  onCreateFolder,
  onRenameFolder,
  onDeleteFolder,
  onLockFolder,
  selectedTags,
}: AppSidebarProps) {
  return (
    <Sidebar>
      <SidebarHeader className="p-4">
        <div className="flex items-center gap-2 mb-4">
          <div className="w-8 h-8 rounded-md bg-primary flex items-center justify-center">
            <StickyNote className="w-5 h-5 text-primary-foreground" />
          </div>
          <span className="text-lg font-semibold">NoteVault</span>
        </div>
        <div className="flex gap-2">
          <Button
            className="flex-1 gap-2"
            size="sm"
            onClick={onCreateNote}
            data-testid="button-new-note"
          >
            <Plus className="h-4 w-4" />
            Note
          </Button>
          <Button
            variant="outline"
            className="flex-1 gap-2"
            size="sm"
            onClick={onCreateBookmark}
            data-testid="button-new-bookmark"
          >
            <Plus className="h-4 w-4" />
            Bookmark
          </Button>
        </div>
      </SidebarHeader>

      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupContent>
            <SidebarMenu>
              {filterItems.map((item) => (
                <SidebarMenuItem key={item.id}>
                  <SidebarMenuButton
                    isActive={selectedFilter === item.id && !selectedFolderId}
                    onClick={() => {
                      onSelectFilter(item.id);
                      onSelectFolder(undefined);
                    }}
                    data-testid={`filter-${item.id}`}
                  >
                    <item.icon className="h-4 w-4" />
                    <span>{item.label}</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        <SidebarSeparator />

        <SidebarGroup>
          <SidebarGroupContent>
            <FolderTree
              folders={folders}
              selectedFolderId={selectedFolderId}
              onSelectFolder={(id) => {
                onSelectFolder(id);
                onSelectFilter("all");
              }}
              onCreateFolder={onCreateFolder}
              onRenameFolder={onRenameFolder}
              onDeleteFolder={onDeleteFolder}
              onLockFolder={onLockFolder}
            />
          </SidebarGroupContent>
        </SidebarGroup>

        <SidebarSeparator />

        <SidebarGroup>
          <SidebarGroupLabel className="px-2">Tags</SidebarGroupLabel>
          <SidebarGroupContent className="px-2">
            <div className="flex flex-wrap gap-1.5 py-2">
              {tags.map((tag) => (
                <TagBadge
                  key={tag.name}
                  name={tag.name}
                  count={tag.count}
                  onClick={() => onSelectTag(tag.name)}
                  selected={selectedTags.includes(tag.name)}
                />
              ))}
            </div>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter className="p-4">
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton data-testid="button-settings">
              <Settings className="h-4 w-4" />
              <span>Settings</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  );
}
