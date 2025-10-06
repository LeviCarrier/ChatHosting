import { useState } from "react";
import JoinRoomModal from "../JoinRoomModal";
import { Button } from "@/components/ui/button";

export default function JoinRoomModalExample() {
  const [open, setOpen] = useState(true);

  return (
    <div className="p-6 bg-background">
      <Button onClick={() => setOpen(true)}>Open Join Modal</Button>
      <JoinRoomModal
        open={open}
        onOpenChange={setOpen}
        roomName="Private Discussion"
        onJoin={(password) => console.log("Join with password:", password)}
      />
    </div>
  );
}
