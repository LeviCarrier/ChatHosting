import { MessageSquare, Plus, List, Shield } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import UserDisplay, { type UserRole } from "@/components/UserDisplay";
import { useLocation } from "wouter";
import { useState } from "react";
import CreateRoomModal from "@/components/CreateRoomModal";
import AdminPanel from "@/components/AdminPanel";

export default function Home() {
  const [, setLocation] = useLocation();
  const [createRoomOpen, setCreateRoomOpen] = useState(false);
  const [adminPanelOpen, setAdminPanelOpen] = useState(false);

  const currentUser = { username: "Levi3727", role: "owner" as UserRole };

  const mockRecentRooms = [
    { id: "general", name: "General Chat", lastActive: "2 minutes ago" },
    { id: "tech", name: "Tech Talk", lastActive: "1 hour ago" },
  ];

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b bg-card px-4 py-3">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-primary flex items-center justify-center">
              <MessageSquare className="w-5 h-5 text-primary-foreground" />
            </div>
            <h1 className="text-xl font-semibold">ChatRoom</h1>
          </div>
          <UserDisplay username={currentUser.username} role={currentUser.role} />
        </div>
      </header>

      <div className="max-w-6xl mx-auto p-6">
        <div className="mb-8">
          <h2 className="text-3xl font-bold mb-2">Welcome back, <UserDisplay username={currentUser.username} role={currentUser.role} /></h2>
          <p className="text-muted-foreground">Choose an action to get started</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
          <Card className="hover-elevate cursor-pointer" onClick={() => setCreateRoomOpen(true)} data-testid="card-create-room">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Plus className="w-5 h-5 text-primary" />
                Create Room
              </CardTitle>
              <CardDescription>Start a new chat room with custom settings</CardDescription>
            </CardHeader>
          </Card>

          {(currentUser.role === "owner" || currentUser.role === "coowner") && (
            <>
              <Card className="hover-elevate cursor-pointer" onClick={() => setLocation("/browse-rooms")} data-testid="card-browse-rooms">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <List className="w-5 h-5 text-primary" />
                    Browse All Rooms
                  </CardTitle>
                  <CardDescription>View and join any active room</CardDescription>
                </CardHeader>
              </Card>

              <Card className="hover-elevate cursor-pointer" onClick={() => setAdminPanelOpen(true)} data-testid="card-admin-panel">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Shield className="w-5 h-5 text-primary" />
                    Admin Panel
                  </CardTitle>
                  <CardDescription>Manage users and review reports</CardDescription>
                </CardHeader>
              </Card>
            </>
          )}
        </div>

        {mockRecentRooms.length > 0 && (
          <div>
            <h3 className="text-lg font-semibold mb-4">Recent Rooms</h3>
            <div className="space-y-2">
              {mockRecentRooms.map((room) => (
                <Card
                  key={room.id}
                  className="hover-elevate cursor-pointer"
                  onClick={() => setLocation(`/room/${room.id}`)}
                  data-testid={`recent-room-${room.id}`}
                >
                  <CardContent className="p-4 flex items-center justify-between">
                    <div>
                      <h4 className="font-medium">{room.name}</h4>
                      <p className="text-sm text-muted-foreground">Last active: {room.lastActive}</p>
                    </div>
                    <Button variant="outline" data-testid={`button-rejoin-${room.id}`}>Rejoin</Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )}
      </div>

      <CreateRoomModal
        open={createRoomOpen}
        onOpenChange={setCreateRoomOpen}
        onCreateRoom={(name, password) => {
          console.log("Create room:", name, password);
          setLocation("/room/new");
        }}
      />

      <AdminPanel open={adminPanelOpen} onOpenChange={setAdminPanelOpen} />
    </div>
  );
}
