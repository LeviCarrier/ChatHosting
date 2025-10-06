import MessageInput from "../MessageInput";

export default function MessageInputExample() {
  return (
    <div className="bg-background">
      <MessageInput
        onSend={(msg) => console.log("Sent:", msg)}
        placeholder="Type your message here..."
      />
    </div>
  );
}
