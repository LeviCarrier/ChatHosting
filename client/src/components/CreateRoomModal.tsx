import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";

interface CreateRoomModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onCreateRoom?: (name: string, password: string | null) => void;
}

export default function CreateRoomModal({ open, onOpenChange, onCreateRoom }: CreateRoomModalProps) {
  const [roomName, setRoomName] = useState("");
  const [password, setPassword] = useState("");
  const [hasPassword, setHasPassword] = useState(false);

  const handleCreate = () => {
    if (roomName.trim()) {
      onCreateRoom?.(roomName, hasPassword ? password : null);
      setRoomName("");
      setPassword("");
      setHasPassword(false);
      onOpenChange(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent data-testid="modal-create-room">
        <DialogHeader>
          <DialogTitle>Create New Room</DialogTitle>
          <DialogDescription>
            Create a new chat room. Optionally add a password for privacy.
          </DialogDescription>
        </DialogHeader>
        
        <div className="space-y-4 py-4">
          <div className="space-y-2">
            <Label htmlFor="room-name">Room Name</Label>
            <Input
              id="room-name"
              value={roomName}
              onChange={(e) => setRoomName(e.target.value)}
              placeholder="Enter room name..."
              data-testid="input-room-name"
            />
          </div>
          
          <div className="flex items-center justify-between">
            <Label htmlFor="password-toggle">Password Protected</Label>
            <Switch
              id="password-toggle"
              checked={hasPassword}
              onCheckedChange={setHasPassword}
              data-testid="toggle-password"
            />
          </div>
          
          {hasPassword && (
            <div className="space-y-2">
              <Label htmlFor="room-password">Password</Label>
              <Input
                id="room-password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter password..."
                data-testid="input-room-password"
              />
            </div>
          )}
        </div>
        
        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)} data-testid="button-cancel">
            Cancel
          </Button>
          <Button onClick={handleCreate} disabled={!roomName.trim()} data-testid="button-create">
            Create Room
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
