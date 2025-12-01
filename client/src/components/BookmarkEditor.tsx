import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { TagBadge } from "./TagBadge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { X, Save, Plus, FolderOpen, Link2, Globe, Loader2 } from "lucide-react";
import type { Bookmark } from "./BookmarkCard";
import type { FolderItem } from "./FolderTree";

interface BookmarkEditorProps {
  bookmark?: Bookmark;
  folders: FolderItem[];
  availableTags: string[];
  onSave: (bookmark: Partial<Bookmark>) => void;
  onClose: () => void;
}

export function BookmarkEditor({
  bookmark,
  folders,
  availableTags,
  onSave,
  onClose,
}: BookmarkEditorProps) {
  const [url, setUrl] = useState(bookmark?.url || "");
  const [title, setTitle] = useState(bookmark?.title || "");
  const [description, setDescription] = useState(bookmark?.description || "");
  const [selectedTags, setSelectedTags] = useState<string[]>(bookmark?.tags || []);
  const [folderId, setFolderId] = useState<string | undefined>(bookmark?.folderId);
  const [newTag, setNewTag] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSave = () => {
    onSave({
      id: bookmark?.id,
      url,
      title: title || url,
      description,
      tags: selectedTags,
      folderId,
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

  const getDomain = (urlStr: string) => {
    try {
      return new URL(urlStr).hostname.replace("www.", "");
    } catch {
      return "";
    }
  };

  return (
    <div className="flex flex-col h-full bg-background border-l">
      <div className="flex items-center justify-between gap-2 p-4 border-b">
        <h2 className="text-lg font-medium">
          {bookmark ? "Edit Bookmark" : "New Bookmark"}
        </h2>
        <Button variant="ghost" size="icon" onClick={onClose} data-testid="button-close-bookmark-editor">
          <X className="h-4 w-4" />
        </Button>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        <div className="space-y-2">
          <label className="text-sm font-medium flex items-center gap-2">
            <Link2 className="h-4 w-4" />
            URL
          </label>
          <Input
            placeholder="https://example.com"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            data-testid="input-bookmark-url"
          />
          {url && getDomain(url) && (
            <p className="text-xs text-muted-foreground flex items-center gap-1">
              <Globe className="h-3 w-3" />
              {getDomain(url)}
            </p>
          )}
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium">Title</label>
          <Input
            placeholder="Bookmark title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            data-testid="input-bookmark-title"
          />
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium">Description</label>
          <Textarea
            placeholder="Add a description..."
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            rows={3}
            data-testid="input-bookmark-description"
          />
        </div>

        <div className="flex items-center gap-2">
          <FolderOpen className="h-4 w-4 text-muted-foreground" />
          <Select value={folderId} onValueChange={setFolderId}>
            <SelectTrigger className="w-48 h-8" data-testid="select-bookmark-folder">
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

        <div className="space-y-2">
          <label className="text-sm font-medium">Tags</label>
          <div className="flex flex-wrap gap-2">
            {selectedTags.map((tag) => (
              <TagBadge key={tag} name={tag} removable onRemove={() => removeTag(tag)} />
            ))}
            <div className="flex items-center gap-1">
              <Select value="" onValueChange={addTag}>
                <SelectTrigger className="w-32 h-7" data-testid="select-bookmark-add-tag">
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
                  data-testid="input-bookmark-new-tag"
                />
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-7 w-7"
                  onClick={() => addTag(newTag)}
                  data-testid="button-bookmark-add-new-tag"
                >
                  <Plus className="h-3 w-3" />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="p-4 border-t">
        <Button
          className="w-full gap-2"
          onClick={handleSave}
          disabled={!url}
          data-testid="button-save-bookmark"
        >
          {isLoading ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            <Save className="h-4 w-4" />
          )}
          Save bookmark
        </Button>
      </div>
    </div>
  );
}
