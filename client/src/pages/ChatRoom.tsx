import { useState } from "react";
import { Settings, LogOut, Shield, List, DoorOpen } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { ScrollArea } from "@/components/ui/scroll-area";
import ChatMessage from "@/components/ChatMessage";
import MessageInput from "@/components/MessageInput";
import UserListItem from "@/components/UserListItem";
import RoomExitModal from "@/components/RoomExitModal";
import AdminPanel from "@/components/AdminPanel";
import UserDisplay, { type UserRole } from "@/components/UserDisplay";
import { useLocation } from "wouter";

export default function ChatRoom() {
  const [, setLocation] = useLocation();
  const [exitRoomOpen, setExitRoomOpen] = useState(false);
  const [closeRoomOpen, setCloseRoomOpen] = useState(false);
  const [adminPanelOpen, setAdminPanelOpen] = useState(false);
  const [userPanelOpen, setUserPanelOpen] = useState(true);

  const currentUser = { username: "Levi3727", role: "owner" as UserRole };
  const isRoomAdmin = true;

  const mockMessages = [
    { id: "1", username: "Levi3727", role: "owner" as UserRole, message: "Welcome everyone to General Chat!", timestamp: "14:20", isDeleted: false },
    { id: "2", username: "AdminUser", role: "coowner" as UserRole, message: "Thanks for creating this room!", timestamp: "14:21", isDeleted: false },
    { id: "3", username: "JohnDoe", message: "Happy to be here!", timestamp: "14:22", isDeleted: false },
    { id: "4", isSystem: true, message: "JaneSmith joined the room", timestamp: "14:23" },
    { id: "5", username: "JaneSmith", message: "Hey everyone! What are we discussing?", timestamp: "14:24", isDeleted: false },
    { id: "6", username: "SpamUser", message: "This message was deleted", originalMessage: "This message was deleted", timestamp: "14:25", isDeleted: true },
    { id: "7", username: "JohnDoe", message: "This is an edited message", timestamp: "14:26", isDeleted: false, isEdited: true },
  ];

  const handleEditMessage = (messageId: string, newMessage: string) => {
    console.log("Edit message:", messageId, newMessage);
  };

  const handleDeleteMessage = (messageId: string) => {
    console.log("Delete message:", messageId);
  };

  const handleCloseRoom = () => {
    console.log("Close room");
    setCloseRoomOpen(false);
    setLocation("/");
  };

  const mockUsers = [
    { username: "Levi3727", role: "owner" as UserRole, isOnline: true },
    { username: "AdminUser", role: "coowner" as UserRole, isOnline: true },
    { username: "JohnDoe", isOnline: true },
    { username: "JaneSmith", isOnline: true },
    { username: "BobSmith", isOnline: false },
  ];

  const currentRoomName = "General Chat";

  return (
    <div className="h-screen flex flex-col bg-background">
      <header className="border-b bg-card px-4 py-3 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <h2 className="font-semibold text-lg">{currentRoomName}</h2>
        </div>

        <div className="flex items-center gap-2">
          {isRoomAdmin && (
            <Button
              variant="destructive"
              size="sm"
              onClick={() => setCloseRoomOpen(true)}
              className="gap-2"
              data-testid="button-close-room"
            >
              <DoorOpen className="w-4 h-4" />
              Close Room
            </Button>
          )}
          
          <Button
            variant="ghost"
            size="icon"
            className="lg:hidden"
            onClick={() => setUserPanelOpen(!userPanelOpen)}
            data-testid="button-toggle-users"
          >
            <Settings className="w-4 h-4" />
          </Button>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="gap-2" data-testid="button-user-menu">
                <UserDisplay username={currentUser.username} role={currentUser.role} />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              {(currentUser.role === "owner" || currentUser.role === "coowner") && (
                <>
                  <DropdownMenuItem onClick={() => setLocation("/browse-rooms")} data-testid="menu-browse-rooms">
                    <List className="w-4 h-4 mr-2" />
                    Browse All Rooms
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => setAdminPanelOpen(true)} data-testid="menu-admin-panel">
                    <Shield className="w-4 h-4 mr-2" />
                    Admin Panel
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                </>
              )}
              <DropdownMenuItem onClick={() => setExitRoomOpen(true)} data-testid="menu-exit-room">
                <LogOut className="w-4 h-4 mr-2" />
                Leave Room
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => setLocation("/")} data-testid="menu-home">
                Home
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </header>

      <div className="flex-1 flex overflow-hidden">
        <main className="flex-1 flex flex-col min-w-0">
          <ScrollArea className="flex-1">
            <div className="py-2">
              {mockMessages.map((msg) => (
                <ChatMessage
                  key={msg.id}
                  id={msg.id}
                  username={msg.username || ""}
                  role={msg.role}
                  message={msg.message}
                  originalMessage={msg.originalMessage}
                  timestamp={msg.timestamp}
                  isSystem={msg.isSystem}
                  isDeleted={msg.isDeleted}
                  isEdited={msg.isEdited}
                  currentUserRole={currentUser.role}
                  currentUsername={currentUser.username}
                  onEdit={handleEditMessage}
                  onDelete={handleDeleteMessage}
                />
              ))}
            </div>
          </ScrollArea>
          
          <MessageInput onSend={(msg) => console.log("Send message:", msg)} />
        </main>

        <aside
          className={`${
            userPanelOpen ? "w-64" : "w-0"
          } lg:w-64 border-l bg-card transition-all overflow-hidden flex-shrink-0`}
        >
          <div className="h-full flex flex-col">
            <div className="p-4 border-b">
              <h3 className="text-sm font-semibold">Members ({mockUsers.length})</h3>
            </div>
            
            <ScrollArea className="flex-1">
              <div className="p-2 space-y-1">
                {mockUsers.map((user) => (
                  <UserListItem
                    key={user.username}
                    username={user.username}
                    role={user.role}
                    isOnline={user.isOnline}
                    canManage={currentUser.role === "owner" || currentUser.role === "coowner"}
                    onKick={() => console.log("Kick", user.username)}
                    onBan={() => console.log("Ban", user.username)}
                    onReport={() => console.log("Report", user.username)}
                  />
                ))}
              </div>
            </ScrollArea>
          </div>
        </aside>
      </div>

      <RoomExitModal
        open={exitRoomOpen}
        onOpenChange={setExitRoomOpen}
        roomName={currentRoomName}
        onExit={(keepHistory) => {
          console.log("Exit room, keep history:", keepHistory);
          setLocation("/");
        }}
      />

      <AlertDialog open={closeRoomOpen} onOpenChange={setCloseRoomOpen}>
        <AlertDialogContent data-testid="modal-close-room">
          <AlertDialogHeader>
            <AlertDialogTitle>Close Room</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to close "{currentRoomName}"? This will remove all users from the room and save the message history for review by Owner and Co-Owners.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel data-testid="button-cancel-close">Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={handleCloseRoom} className="bg-destructive text-destructive-foreground" data-testid="button-confirm-close">
              Close Room
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      <AdminPanel open={adminPanelOpen} onOpenChange={setAdminPanelOpen} />
    </div>
  );
}
