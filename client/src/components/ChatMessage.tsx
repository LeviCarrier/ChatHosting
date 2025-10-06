import { useState } from "react";
import { cn } from "@/lib/utils";
import UserDisplay, { type UserRole } from "./UserDisplay";
import { Button } from "@/components/ui/button";
import { MoreVertical, Trash2, Edit } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";

interface ChatMessageProps {
  id?: string;
  username?: string;
  role?: UserRole;
  message: string;
  originalMessage?: string;
  timestamp: string;
  isSystem?: boolean;
  isDeleted?: boolean;
  isEdited?: boolean;
  currentUserRole?: UserRole;
  currentUsername?: string;
  onEdit?: (messageId: string, newMessage: string) => void;
  onDelete?: (messageId: string) => void;
}

export default function ChatMessage({ 
  id,
  username = "", 
  role, 
  message, 
  originalMessage,
  timestamp, 
  isSystem,
  isDeleted,
  isEdited,
  currentUserRole,
  currentUsername,
  onEdit,
  onDelete
}: ChatMessageProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [editedMessage, setEditedMessage] = useState(message);

  if (isSystem) {
    return (
      <div className="px-4 py-2 text-sm text-muted-foreground text-center">
        {message}
      </div>
    );
  }

  const canSeeDeleted = currentUserRole === "owner" || currentUserRole === "coowner";
  const canManageMessage = currentUsername === username || currentUserRole === "owner" || currentUserRole === "coowner";
  const isOwnMessage = currentUsername === username;

  if (isDeleted && !canSeeDeleted) {
    return null;
  }

  const handleSaveEdit = () => {
    if (editedMessage.trim() && id) {
      onEdit?.(id, editedMessage);
      setIsEditing(false);
    }
  };

  const handleCancelEdit = () => {
    setEditedMessage(message);
    setIsEditing(false);
  };

  return (
    <div className="px-4 py-3 hover-elevate group">
      <div className="flex items-start justify-between gap-4">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1 flex-wrap">
            <UserDisplay username={username} role={role} className="font-medium" />
            <span className="text-xs text-muted-foreground font-mono">{timestamp}</span>
            {isDeleted && canSeeDeleted && (
              <span className="text-xs text-destructive font-medium">(Deleted)</span>
            )}
            {isEdited && !isDeleted && (
              <span className="text-xs text-muted-foreground">(Edited)</span>
            )}
          </div>
          
          {isEditing ? (
            <div className="space-y-2">
              <Input
                value={editedMessage}
                onChange={(e) => setEditedMessage(e.target.value)}
                className="text-sm"
                data-testid="input-edit-message"
                onKeyDown={(e) => {
                  if (e.key === "Enter") handleSaveEdit();
                  if (e.key === "Escape") handleCancelEdit();
                }}
              />
              <div className="flex gap-2">
                <Button size="sm" onClick={handleSaveEdit} data-testid="button-save-edit">
                  Save
                </Button>
                <Button size="sm" variant="outline" onClick={handleCancelEdit} data-testid="button-cancel-edit">
                  Cancel
                </Button>
              </div>
            </div>
          ) : (
            <>
              <p className={cn(
                "text-sm break-words",
                isDeleted && canSeeDeleted ? "text-muted-foreground line-through" : "text-foreground"
              )}>
                {message}
              </p>
              {isDeleted && canSeeDeleted && originalMessage && (
                <p className="text-sm text-muted-foreground mt-1">
                  Original: {originalMessage}
                </p>
              )}
            </>
          )}
        </div>

        {!isDeleted && (isOwnMessage || canManageMessage) && !isEditing && (
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button 
                variant="ghost" 
                size="icon" 
                className="opacity-0 group-hover:opacity-100 h-6 w-6"
                data-testid={`menu-message-${id}`}
              >
                <MoreVertical className="w-3 h-3" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              {isOwnMessage && (
                <DropdownMenuItem onClick={() => setIsEditing(true)} data-testid="action-edit-message">
                  <Edit className="w-3 h-3 mr-2" />
                  Edit
                </DropdownMenuItem>
              )}
              {canManageMessage && (
                <DropdownMenuItem 
                  onClick={() => id && onDelete?.(id)} 
                  className="text-destructive"
                  data-testid="action-delete-message"
                >
                  <Trash2 className="w-3 h-3 mr-2" />
                  Delete
                </DropdownMenuItem>
              )}
            </DropdownMenuContent>
          </DropdownMenu>
        )}
      </div>
    </div>
  );
}
