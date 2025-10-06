import { MoreVertical } from "lucide-react";
import UserDisplay, { type UserRole } from "./UserDisplay";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

interface UserListItemProps {
  username: string;
  role?: UserRole;
  isOnline?: boolean;
  canManage?: boolean;
  onKick?: () => void;
  onBan?: () => void;
  onReport?: () => void;
}

export default function UserListItem({ 
  username, 
  role, 
  isOnline = true,
  canManage,
  onKick,
  onBan,
  onReport
}: UserListItemProps) {
  return (
    <div className="px-3 py-2 flex items-center justify-between gap-2 hover-elevate rounded-md group">
      <div className="flex items-center gap-2 min-w-0 flex-1">
        <div className={`w-2 h-2 rounded-full flex-shrink-0 ${isOnline ? 'bg-status-online' : 'bg-status-offline'}`} />
        <UserDisplay username={username} role={role} className="text-sm truncate" />
      </div>
      
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="ghost" size="icon" className="opacity-0 group-hover:opacity-100 h-6 w-6" data-testid={`menu-${username}`}>
            <MoreVertical className="w-3 h-3" />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end">
          {canManage && (
            <>
              <DropdownMenuItem onClick={onKick} data-testid="action-kick">
                Kick from Room
              </DropdownMenuItem>
              <DropdownMenuItem onClick={onBan} className="text-destructive" data-testid="action-ban">
                Ban from Room
              </DropdownMenuItem>
            </>
          )}
          <DropdownMenuItem onClick={onReport} data-testid="action-report">
            Report User
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
}
