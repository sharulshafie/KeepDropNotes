import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Lock, Eye, EyeOff, AlertCircle } from "lucide-react";

type LockScope = "item" | "folder" | "tag";

interface LockModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLock: (password: string, scope: LockScope) => void;
  mode: "lock" | "unlock";
  itemName: string;
  showScopeOptions?: boolean;
}

export function LockModal({
  isOpen,
  onClose,
  onLock,
  mode,
  itemName,
  showScopeOptions = false,
}: LockModalProps) {
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [scope, setScope] = useState<LockScope>("item");
  const [error, setError] = useState("");

  const handleSubmit = () => {
    setError("");
    
    if (!password) {
      setError("Password is required");
      return;
    }

    if (mode === "lock" && password !== confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    if (password.length < 4) {
      setError("Password must be at least 4 characters");
      return;
    }

    onLock(password, scope);
    resetForm();
  };

  const resetForm = () => {
    setPassword("");
    setConfirmPassword("");
    setShowPassword(false);
    setScope("item");
    setError("");
  };

  const handleClose = () => {
    resetForm();
    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Lock className="h-5 w-5" />
            {mode === "lock" ? "Lock" : "Unlock"} {itemName}
          </DialogTitle>
          <DialogDescription>
            {mode === "lock"
              ? "Set a password to protect this content. You'll need this password to view it."
              : "Enter the password to unlock this content."}
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4 py-4">
          <div className="space-y-2">
            <Label htmlFor="password">Password</Label>
            <div className="relative">
              <Input
                id="password"
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter password"
                className="pr-10"
                data-testid="input-lock-password"
              />
              <Button
                type="button"
                variant="ghost"
                size="icon"
                className="absolute right-0 top-0 h-full"
                onClick={() => setShowPassword(!showPassword)}
                data-testid="button-toggle-password-visibility"
              >
                {showPassword ? (
                  <EyeOff className="h-4 w-4" />
                ) : (
                  <Eye className="h-4 w-4" />
                )}
              </Button>
            </div>
          </div>

          {mode === "lock" && (
            <div className="space-y-2">
              <Label htmlFor="confirmPassword">Confirm password</Label>
              <Input
                id="confirmPassword"
                type={showPassword ? "text" : "password"}
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Confirm password"
                data-testid="input-lock-confirm-password"
              />
            </div>
          )}

          {showScopeOptions && mode === "lock" && (
            <div className="space-y-3">
              <Label>Apply lock to</Label>
              <RadioGroup value={scope} onValueChange={(v) => setScope(v as LockScope)}>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="item" id="scope-item" />
                  <Label htmlFor="scope-item" className="font-normal">
                    This item only
                  </Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="folder" id="scope-folder" />
                  <Label htmlFor="scope-folder" className="font-normal">
                    Current folder and all its contents
                  </Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="tag" id="scope-tag" />
                  <Label htmlFor="scope-tag" className="font-normal">
                    All items with the same tags
                  </Label>
                </div>
              </RadioGroup>
            </div>
          )}

          {error && (
            <div className="flex items-center gap-2 text-destructive text-sm">
              <AlertCircle className="h-4 w-4" />
              {error}
            </div>
          )}
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={handleClose} data-testid="button-cancel-lock">
            Cancel
          </Button>
          <Button onClick={handleSubmit} data-testid="button-confirm-lock">
            {mode === "lock" ? "Lock" : "Unlock"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
