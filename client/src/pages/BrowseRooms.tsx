import { useState } from "react";
import { ArrowLeft, Lock, Users, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import UserDisplay, { type UserRole } from "@/components/UserDisplay";
import CreateRoomModal from "@/components/CreateRoomModal";
import JoinRoomModal from "@/components/JoinRoomModal";
import { useLocation } from "wouter";

export default function BrowseRooms() {
  const [, setLocation] = useLocation();
  const [createRoomOpen, setCreateRoomOpen] = useState(false);
  const [joinRoomOpen, setJoinRoomOpen] = useState(false);
  const [selectedRoom, setSelectedRoom] = useState<{ name: string; isPasswordProtected: boolean } | null>(null);
  const [searchQuery, setSearchQuery] = useState("");

  const currentUser = { username: "Levi3727", role: "owner" as UserRole };

  const mockRooms = [
    { id: "general", name: "General Chat", memberCount: 42, isPasswordProtected: false, creator: "Levi3727", creatorRole: "owner" as UserRole },
    { id: "tech", name: "Tech Talk", memberCount: 15, isPasswordProtected: false, creator: "JohnDoe" },
    { id: "private", name: "Private Discussion", memberCount: 8, isPasswordProtected: true, creator: "AdminUser", creatorRole: "coowner" as UserRole },
    { id: "gaming", name: "Gaming Lounge", memberCount: 23, isPasswordProtected: false, creator: "JaneSmith" },
    { id: "music", name: "Music Fans", memberCount: 12, isPasswordProtected: true, creator: "BobJones" },
  ];

  const filteredRooms = mockRooms.filter(room =>
    room.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleJoinRoom = (room: typeof mockRooms[0]) => {
    if (room.isPasswordProtected && currentUser.role !== "owner" && currentUser.role !== "coowner") {
      setSelectedRoom({ name: room.name, isPasswordProtected: room.isPasswordProtected });
      setJoinRoomOpen(true);
    } else {
      console.log("Joining room:", room.name);
      setLocation("/");
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b bg-card px-4 py-3">
        <div className="max-w-6xl mx-auto flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setLocation("/")}
              data-testid="button-back"
            >
              <ArrowLeft className="w-4 h-4" />
            </Button>
            <h1 className="text-xl font-semibold">Browse All Rooms</h1>
          </div>
          <Button onClick={() => setCreateRoomOpen(true)} className="gap-2" data-testid="button-create-room">
            <Plus className="w-4 h-4" />
            Create Room
          </Button>
        </div>
      </header>

      <div className="max-w-6xl mx-auto p-6">
        <Card>
          <CardHeader>
            <CardTitle>All Active Rooms</CardTitle>
            <CardDescription>
              Browse and join any room across the platform (Owner/Co-Owner access)
            </CardDescription>
            <Input
              placeholder="Search rooms..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="mt-4"
              data-testid="input-search-rooms"
            />
          </CardHeader>
          <CardContent>
            <ScrollArea className="h-[600px]">
              <div className="space-y-3">
                {filteredRooms.map((room) => (
                  <div
                    key={room.id}
                    className="p-4 rounded-md border hover-elevate flex items-center justify-between gap-4"
                    data-testid={`room-card-${room.id}`}
                  >
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-2">
                        <h3 className="font-medium text-lg">{room.name}</h3>
                        {room.isPasswordProtected && (
                          <Lock className="w-4 h-4 text-muted-foreground" />
                        )}
                      </div>
                      <div className="flex items-center gap-4 text-sm text-muted-foreground">
                        <div className="flex items-center gap-1">
                          <Users className="w-3.5 h-3.5" />
                          <span>{room.memberCount} members</span>
                        </div>
                        <div>
                          Creator: <UserDisplay username={room.creator} role={room.creatorRole} />
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Button
                        onClick={() => handleJoinRoom(room)}
                        data-testid={`button-join-${room.id}`}
                      >
                        Join Room
                      </Button>
                      {currentUser.role === "owner" && (
                        <Button
                          variant="destructive"
                          onClick={() => console.log("Close room:", room.name)}
                          data-testid={`button-close-${room.id}`}
                        >
                          Close Room
                        </Button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </ScrollArea>
          </CardContent>
        </Card>
      </div>

      <CreateRoomModal
        open={createRoomOpen}
        onOpenChange={setCreateRoomOpen}
        onCreateRoom={(name, password) => console.log("Create room:", name, password)}
      />

      {selectedRoom && (
        <JoinRoomModal
          open={joinRoomOpen}
          onOpenChange={setJoinRoomOpen}
          roomName={selectedRoom.name}
          onJoin={(password) => {
            console.log("Join room with password:", password);
            setLocation("/");
          }}
        />
      )}
    </div>
  );
}
