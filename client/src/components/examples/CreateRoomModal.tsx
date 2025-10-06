import { useState } from "react";
import CreateRoomModal from "../CreateRoomModal";
import { Button } from "@/components/ui/button";

export default function CreateRoomModalExample() {
  const [open, setOpen] = useState(true);

  return (
    <div className="p-6 bg-background">
      <Button onClick={() => setOpen(true)}>Open Modal</Button>
      <CreateRoomModal
        open={open}
        onOpenChange={setOpen}
        onCreateRoom={(name, password) => {
          console.log("Create room:", name, "Password:", password);
        }}
      />
    </div>
  );
}
