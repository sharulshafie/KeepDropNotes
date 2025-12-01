import { ThemeProvider } from "../ThemeProvider";
import { ThemeToggle } from "../ThemeToggle";

export default function ThemeToggleExample() {
  return (
    <ThemeProvider>
      <div className="flex items-center gap-4">
        <span className="text-sm text-muted-foreground">Toggle dark/light mode:</span>
        <ThemeToggle />
      </div>
    </ThemeProvider>
  );
}
