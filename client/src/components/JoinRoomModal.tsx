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
import { Lock } from "lucide-react";

interface JoinRoomModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  roomName: string;
  onJoin?: (password: string) => void;
}

export default function JoinRoomModal({ open, onOpenChange, roomName, onJoin }: JoinRoomModalProps) {
  const [password, setPassword] = useState("");

  const handleJoin = () => {
    onJoin?.(password);
    setPassword("");
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent data-testid="modal-join-room">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Lock className="w-4 h-4" />
            Password Required
          </DialogTitle>
          <DialogDescription>
            This room is password protected. Enter the password to join.
          </DialogDescription>
        </DialogHeader>
        
        <div className="space-y-4 py-4">
          <div className="space-y-2">
            <Label>Room</Label>
            <div className="font-medium">{roomName}</div>
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="room-password">Password</Label>
            <Input
              id="room-password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter room password..."
              data-testid="input-join-password"
              onKeyDown={(e) => e.key === "Enter" && handleJoin()}
            />
          </div>
        </div>
        
        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)} data-testid="button-cancel-join">
            Cancel
          </Button>
          <Button onClick={handleJoin} disabled={!password.trim()} data-testid="button-join-room">
            Join Room
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
