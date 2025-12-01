import { BookmarkCard } from "../BookmarkCard";

export default function BookmarkCardExample() {
  const bookmark = {
    id: "1",
    title: "React Documentation",
    url: "https://react.dev",
    description: "The official React documentation with guides, tutorials, and API reference for building user interfaces.",
    tags: ["Research", "Work"],
    folderName: "Development",
    savedAt: new Date(),
  };

  return (
    <div className="max-w-md">
      <BookmarkCard
        bookmark={bookmark}
        onClick={() => console.log("Bookmark clicked")}
        onOpen={() => console.log("Open link clicked")}
        onDelete={() => console.log("Delete clicked")}
        onMoveToFolder={() => console.log("Move to folder clicked")}
      />
    </div>
  );
}
