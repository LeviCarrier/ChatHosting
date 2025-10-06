import { Lock, Users } from "lucide-react";
import { cn } from "@/lib/utils";

interface RoomListItemProps {
  name: string;
  memberCount: number;
  isPasswordProtected: boolean;
  isActive?: boolean;
  onClick?: () => void;
}

export default function RoomListItem({ 
  name, 
  memberCount, 
  isPasswordProtected, 
  isActive,
  onClick 
}: RoomListItemProps) {
  return (
    <button
      onClick={onClick}
      data-testid={`room-${name}`}
      className={cn(
        "w-full px-4 py-3 flex items-center justify-between gap-3 text-left hover-elevate active-elevate-2 rounded-md border",
        isActive && "bg-sidebar-accent border-l-4 border-l-primary"
      )}
    >
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2">
          <h3 className="font-medium text-sm truncate">{name}</h3>
          {isPasswordProtected && <Lock className="w-3 h-3 text-muted-foreground flex-shrink-0" />}
        </div>
      </div>
      <div className="flex items-center gap-1 text-xs text-muted-foreground flex-shrink-0">
        <Users className="w-3 h-3" />
        <span>{memberCount}</span>
      </div>
    </button>
  );
}
