import { useState } from "react";
import { FolderTree, type FolderItem } from "../FolderTree";

const sampleFolders: FolderItem[] = [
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
];

export default function FolderTreeExample() {
  const [selectedId, setSelectedId] = useState<string | undefined>();

  return (
    <div className="w-64 bg-sidebar p-4 rounded-lg">
      <FolderTree
        folders={sampleFolders}
        selectedFolderId={selectedId}
        onSelectFolder={setSelectedId}
        onCreateFolder={(parentId) => console.log("Create folder in", parentId)}
        onRenameFolder={(id) => console.log("Rename folder", id)}
        onDeleteFolder={(id) => console.log("Delete folder", id)}
        onLockFolder={(id) => console.log("Lock folder", id)}
      />
    </div>
  );
}
