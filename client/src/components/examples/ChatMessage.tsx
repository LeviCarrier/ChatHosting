import ChatMessage from "../ChatMessage";

export default function ChatMessageExample() {
  return (
    <div className="bg-background space-y-1">
      <ChatMessage
        id="1"
        username="Levi3727"
        role="owner"
        message="Welcome to the chat room!"
        timestamp="14:23"
        currentUserRole="owner"
        currentUsername="Levi3727"
        onEdit={(id, msg) => console.log("Edit:", id, msg)}
        onDelete={(id) => console.log("Delete:", id)}
      />
      <ChatMessage
        id="2"
        username="AdminUser"
        role="coowner"
        message="Thanks for joining everyone!"
        timestamp="14:24"
        currentUserRole="owner"
        currentUsername="Levi3727"
        onEdit={(id, msg) => console.log("Edit:", id, msg)}
        onDelete={(id) => console.log("Delete:", id)}
      />
      <ChatMessage
        id="3"
        username="JohnDoe"
        message="This message was edited"
        timestamp="14:25"
        isEdited
        currentUserRole="owner"
        currentUsername="Levi3727"
        onEdit={(id, msg) => console.log("Edit:", id, msg)}
        onDelete={(id) => console.log("Delete:", id)}
      />
      <ChatMessage
        id="4"
        username="SpamUser"
        message="Deleted spam message"
        originalMessage="Deleted spam message"
        timestamp="14:25"
        isDeleted
        currentUserRole="owner"
        currentUsername="Levi3727"
      />
      <ChatMessage
        message="User JaneSmith joined the room"
        timestamp="14:26"
        isSystem
      />
    </div>
  );
}
