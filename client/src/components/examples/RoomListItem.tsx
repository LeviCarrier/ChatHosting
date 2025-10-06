import { useState } from "react";
import RoomListItem from "../RoomListItem";

export default function RoomListItemExample() {
  const [activeRoom, setActiveRoom] = useState("general");

  return (
    <div className="p-4 bg-sidebar space-y-2 max-w-xs">
      <RoomListItem
        name="General Chat"
        memberCount={42}
        isPasswordProtected={false}
        isActive={activeRoom === "general"}
        onClick={() => setActiveRoom("general")}
      />
      <RoomListItem
        name="Private Discussion"
        memberCount={8}
        isPasswordProtected={true}
        isActive={activeRoom === "private"}
        onClick={() => setActiveRoom("private")}
      />
      <RoomListItem
        name="Tech Talk"
        memberCount={15}
        isPasswordProtected={false}
        isActive={activeRoom === "tech"}
        onClick={() => setActiveRoom("tech")}
      />
    </div>
  );
}
