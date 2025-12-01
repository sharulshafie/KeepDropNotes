import { NoteCard } from "../NoteCard";

export default function NoteCardExample() {
  const note = {
    id: "1",
    title: "Project Planning Notes",
    content: "Key milestones for Q1:\n\n1. Complete design review\n2. Finalize API specifications\n3. Begin frontend development\n\nRemember to schedule weekly standups with the team.",
    isPinned: true,
    isArchived: false,
    isLocked: false,
    tags: ["Work", "Important"],
    folderName: "Projects",
    updatedAt: new Date(),
  };

  return (
    <div className="max-w-sm">
      <NoteCard
        note={note}
        onClick={() => console.log("Note clicked")}
        onPin={() => console.log("Pin toggled")}
        onArchive={() => console.log("Archive toggled")}
        onLock={() => console.log("Lock toggled")}
        onDelete={() => console.log("Delete clicked")}
        onMoveToFolder={() => console.log("Move to folder clicked")}
      />
    </div>
  );
}
