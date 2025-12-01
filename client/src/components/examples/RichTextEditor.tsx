import { useState } from "react";
import { RichTextEditor } from "../RichTextEditor";

export default function RichTextEditorExample() {
  const [content, setContent] = useState("<p>Start writing your note here...</p>");

  return (
    <div className="w-full max-w-2xl">
      <RichTextEditor
        content={content}
        onChange={setContent}
        placeholder="Start typing..."
      />
    </div>
  );
}
