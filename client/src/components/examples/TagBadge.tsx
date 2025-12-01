import { TagBadge } from "../TagBadge";

export default function TagBadgeExample() {
  return (
    <div className="flex flex-wrap gap-2">
      <TagBadge name="Work" count={12} onClick={() => console.log("Work clicked")} />
      <TagBadge name="Personal" count={8} />
      <TagBadge name="Ideas" count={5} selected />
      <TagBadge name="Important" removable onRemove={() => console.log("Remove clicked")} />
      <TagBadge name="Research" count={7} />
    </div>
  );
}
