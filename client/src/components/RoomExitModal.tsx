import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { useState } from "react";

interface RoomExitModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  roomName: string;
  onExit?: (keepHistory: boolean) => void;
}

export default function RoomExitModal({ open, onOpenChange, roomName, onExit }: RoomExitModalProps) {
  const [keepHistory, setKeepHistory] = useState<string>("keep");

  const handleExit = () => {
    onExit?.(keepHistory === "keep");
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent data-testid="modal-exit-room">
        <DialogHeader>
          <DialogTitle>Exit Room</DialogTitle>
          <DialogDescription>
            You are the creator of this room. Choose what to do with the chat history.
          </DialogDescription>
        </DialogHeader>
        
        <div className="space-y-4 py-4">
          <div className="space-y-2">
            <Label>Room</Label>
            <div className="font-medium">{roomName}</div>
          </div>
          
          <RadioGroup value={keepHistory} onValueChange={setKeepHistory}>
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="keep" id="keep" data-testid="option-keep" />
              <Label htmlFor="keep" className="font-normal cursor-pointer">
                Keep chat history (you can return later)
              </Label>
            </div>
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="delete" id="delete" data-testid="option-delete" />
              <Label htmlFor="delete" className="font-normal cursor-pointer">
                Delete chat history (room will be closed)
              </Label>
            </div>
          </RadioGroup>
        </div>
        
        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)} data-testid="button-cancel-exit">
            Cancel
          </Button>
          <Button onClick={handleExit} variant={keepHistory === "delete" ? "destructive" : "default"} data-testid="button-confirm-exit">
            Exit Room
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
