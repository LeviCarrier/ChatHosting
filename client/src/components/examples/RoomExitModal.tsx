import { useState } from "react";
import RoomExitModal from "../RoomExitModal";
import { Button } from "@/components/ui/button";

export default function RoomExitModalExample() {
  const [open, setOpen] = useState(true);

  return (
    <div className="p-6 bg-background">
      <Button onClick={() => setOpen(true)}>Open Exit Modal</Button>
      <RoomExitModal
        open={open}
        onOpenChange={setOpen}
        roomName="General Chat"
        onExit={(keep) => console.log("Exit room, keep history:", keep)}
      />
    </div>
  );
}
