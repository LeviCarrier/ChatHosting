import { useState } from "react";
import AdminPanel from "../AdminPanel";
import { Button } from "@/components/ui/button";

export default function AdminPanelExample() {
  const [open, setOpen] = useState(true);

  return (
    <div className="p-6 bg-background">
      <Button onClick={() => setOpen(true)}>Open Admin Panel</Button>
      <AdminPanel open={open} onOpenChange={setOpen} />
    </div>
  );
}
