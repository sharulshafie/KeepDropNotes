import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { RichTextEditor } from "./RichTextEditor";
import { TagBadge } from "./TagBadge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { X, Pin, Lock, Archive, Save, Plus, FolderOpen } from "lucide-react";
import type { Note } from "./NoteCard";
import type { FolderItem } from "./FolderTree";

interface NoteEditorProps {
  note?: Note;
  folders: FolderItem[];
  availableTags: string[];
  onSave: (note: Partial<Note>) => void;
  onClose: () => void;
  onPin?: () => void;
  onLock?: () => void;
  onArchive?: () => void;
}

export function NoteEditor({
  note,
  folders,
  availableTags,
  onSave,
  onClose,
  onPin,
  onLock,
  onArchive,
}: NoteEditorProps) {
  const [title, setTitle] = useState(note?.title || "");
  const [content, setContent] = useState(note?.content || "");
  const [selectedTags, setSelectedTags] = useState<string[]>(note?.tags || []);
  const [folderId, setFolderId] = useState<string | undefined>(note?.folderId);
  const [newTag, setNewTag] = useState("");

  const handleSave = () => {
    onSave({
      id: note?.id,
      title: title || "Untitled",
      content,
      tags: selectedTags,
      folderId,
      isPinned: note?.isPinned,
      isArchived: note?.isArchived,
      isLocked: note?.isLocked,
    });
  };

  const addTag = (tag: string) => {
    if (tag && !selectedTags.includes(tag)) {
      setSelectedTags([...selectedTags, tag]);
    }
    setNewTag("");
  };

  const removeTag = (tag: string) => {
    setSelectedTags(selectedTags.filter((t) => t !== tag));
  };

  const flattenFolders = (items: FolderItem[], prefix = ""): { id: string; name: string }[] => {
    return items.flatMap((item) => [
      { id: item.id, name: prefix + item.name },
      ...(item.children ? flattenFolders(item.children, prefix + item.name + " / ") : []),
    ]);
  };

  const flatFolders = flattenFolders(folders);

  return (
    <div className="flex flex-col h-full bg-background border-l">
      <div className="flex items-center justify-between gap-2 p-4 border-b">
        <h2 className="text-lg font-medium">
          {note ? "Edit Note" : "New Note"}
        </h2>
        <div className="flex items-center gap-1">
          {note && (
            <>
              <Button
                variant="ghost"
                size="icon"
                onClick={onPin}
                className={note.isPinned ? "text-primary" : ""}
                data-testid="button-editor-pin"
              >
                <Pin className={`h-4 w-4 ${note.isPinned ? "fill-current" : ""}`} />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                onClick={onLock}
                className={note.isLocked ? "text-primary" : ""}
                data-testid="button-editor-lock"
              >
                <Lock className="h-4 w-4" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                onClick={onArchive}
                className={note.isArchived ? "text-primary" : ""}
                data-testid="button-editor-archive"
              >
                <Archive className="h-4 w-4" />
              </Button>
            </>
          )}
          <Button variant="ghost" size="icon" onClick={onClose} data-testid="button-close-editor">
            <X className="h-4 w-4" />
          </Button>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        <Input
          placeholder="Note title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="text-xl font-medium border-0 px-0 focus-visible:ring-0"
          data-testid="input-note-title"
        />

        <div className="flex items-center gap-2">
          <FolderOpen className="h-4 w-4 text-muted-foreground" />
          <Select value={folderId} onValueChange={setFolderId}>
            <SelectTrigger className="w-48 h-8" data-testid="select-folder">
              <SelectValue placeholder="Select folder" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="none">No folder</SelectItem>
              {flatFolders.map((folder) => (
                <SelectItem key={folder.id} value={folder.id}>
                  {folder.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <RichTextEditor
          content={content}
          onChange={setContent}
          placeholder="Start writing your note..."
        />

        <div className="space-y-2">
          <label className="text-sm font-medium">Tags</label>
          <div className="flex flex-wrap gap-2">
            {selectedTags.map((tag) => (
              <TagBadge key={tag} name={tag} removable onRemove={() => removeTag(tag)} />
            ))}
            <div className="flex items-center gap-1">
              <Select value="" onValueChange={addTag}>
                <SelectTrigger className="w-32 h-7" data-testid="select-add-tag">
                  <SelectValue placeholder="Add tag" />
                </SelectTrigger>
                <SelectContent>
                  {availableTags
                    .filter((t) => !selectedTags.includes(t))
                    .map((tag) => (
                      <SelectItem key={tag} value={tag}>
                        {tag}
                      </SelectItem>
                    ))}
                </SelectContent>
              </Select>
              <div className="flex items-center">
                <Input
                  placeholder="New tag"
                  value={newTag}
                  onChange={(e) => setNewTag(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && addTag(newTag)}
                  className="w-24 h-7"
                  data-testid="input-new-tag"
                />
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-7 w-7"
                  onClick={() => addTag(newTag)}
                  data-testid="button-add-new-tag"
                >
                  <Plus className="h-3 w-3" />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="p-4 border-t">
        <Button className="w-full gap-2" onClick={handleSave} data-testid="button-save-note">
          <Save className="h-4 w-4" />
          Save note
        </Button>
      </div>
    </div>
  );
}
