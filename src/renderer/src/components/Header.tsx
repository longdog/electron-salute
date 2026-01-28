import { ConfigHeader } from "@/features/config/ui/ConfigHeader";

export function Header() {
  return (
    <header className="flex justify-between items-center p-4 border-b">
      <div className="flex items-center gap-4">
        <ConfigHeader />
      </div>
    </header>
  );
}
