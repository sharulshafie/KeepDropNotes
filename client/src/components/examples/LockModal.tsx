import { useState } from "react";
import { LockModal } from "../LockModal";
import { Button } from "@/components/ui/button";

export default function LockModalExample() {
  const [isOpen, setIsOpen] = useState(true);

  return (
    <>
      <Button onClick={() => setIsOpen(true)}>Open Lock Modal</Button>
      <LockModal
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        onLock={(password, scope) => {
          console.log("Lock with password:", password, "scope:", scope);
          setIsOpen(false);
        }}
        mode="lock"
        itemName="Project Notes"
        showScopeOptions
      />
    </>
  );
}
