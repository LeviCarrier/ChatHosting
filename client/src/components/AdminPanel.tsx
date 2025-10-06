import { useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import UserDisplay, { type UserRole } from "./UserDisplay";
import ReportCard from "./ReportCard";
import { Shield, Users, AlertCircle, Clock } from "lucide-react";

interface AdminPanelProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export default function AdminPanel({ open, onOpenChange }: AdminPanelProps) {
  const [activeTab, setActiveTab] = useState("reports");

  const mockClosedRooms = [
    { id: "old-chat", name: "Old General Chat", closedDate: "2024-09-15", messageCount: 234 },
    { id: "archived", name: "Archived Discussion", closedDate: "2024-08-20", messageCount: 89 },
  ];

  const mockReports = [
    {
      id: "1",
      reporterUsername: "JohnDoe",
      reportedUsername: "SpamUser",
      reason: "Spamming advertisements repeatedly",
      timestamp: "14:23",
    },
    {
      id: "2",
      reporterUsername: "JaneSmith",
      reporterRole: "coowner" as UserRole,
      reportedUsername: "TrollUser",
      reason: "Harassment and inappropriate language",
      timestamp: "13:45",
    },
  ];

  const mockUsers = [
    { username: "Levi3727", role: "owner" as UserRole, joinedDate: "2024-01-01", status: "Active" },
    { username: "AdminUser", role: "coowner" as UserRole, joinedDate: "2024-02-15", status: "Active" },
    { username: "JohnDoe", joinedDate: "2024-03-10", status: "Active" },
    { username: "SpamUser", joinedDate: "2024-10-01", status: "Reported" },
  ];

  const mockActiveRooms = [
    { name: "General Chat", members: 42, creator: "Levi3727", creatorRole: "owner" as UserRole },
    { name: "Tech Talk", members: 15, creator: "JohnDoe" },
    { name: "Private Discussion", members: 8, creator: "AdminUser", creatorRole: "coowner" as UserRole },
  ];

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl max-h-[80vh] overflow-hidden flex flex-col" data-testid="modal-admin-panel">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Shield className="w-5 h-5 text-primary" />
            Admin Panel
          </DialogTitle>
          <DialogDescription>
            Manage users, review reports, and monitor active rooms
          </DialogDescription>
        </DialogHeader>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="flex-1 overflow-hidden flex flex-col">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="reports" data-testid="tab-reports">
              <AlertCircle className="w-4 h-4 mr-2" />
              Reports
              <Badge variant="destructive" className="ml-2">
                {mockReports.length}
              </Badge>
            </TabsTrigger>
            <TabsTrigger value="users" data-testid="tab-users">
              <Users className="w-4 h-4 mr-2" />
              Users
            </TabsTrigger>
            <TabsTrigger value="rooms" data-testid="tab-rooms">
              <Clock className="w-4 h-4 mr-2" />
              Active Rooms
            </TabsTrigger>
            <TabsTrigger value="closed" data-testid="tab-closed">
              <Clock className="w-4 h-4 mr-2" />
              Closed Rooms
            </TabsTrigger>
          </TabsList>

          <div className="flex-1 overflow-y-auto mt-4">
            <TabsContent value="reports" className="mt-0 space-y-4">
              {mockReports.map((report) => (
                <ReportCard
                  key={report.id}
                  reporterId={report.id}
                  reporterUsername={report.reporterUsername}
                  reporterRole={report.reporterRole}
                  reportedUsername={report.reportedUsername}
                  reason={report.reason}
                  timestamp={report.timestamp}
                  onDismiss={() => console.log("Dismiss report", report.id)}
                  onTakeAction={() => console.log("Take action", report.id)}
                />
              ))}
            </TabsContent>

            <TabsContent value="users" className="mt-0">
              <Card>
                <CardHeader>
                  <CardTitle>User Management</CardTitle>
                  <CardDescription>View and manage all registered users</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <Input placeholder="Search users..." data-testid="input-search-users" />
                    <div className="space-y-2">
                      {mockUsers.map((user) => (
                        <div
                          key={user.username}
                          className="flex items-center justify-between p-3 rounded-md border hover-elevate"
                          data-testid={`user-${user.username}`}
                        >
                          <div className="space-y-1">
                            <UserDisplay username={user.username} role={user.role} />
                            <div className="text-xs text-muted-foreground">
                              Joined: {user.joinedDate}
                            </div>
                          </div>
                          <div className="flex items-center gap-2">
                            <Badge variant={user.status === "Reported" ? "destructive" : "secondary"}>
                              {user.status}
                            </Badge>
                            {user.role !== "owner" && (
                              <Button variant="outline" size="sm" data-testid={`action-manage-${user.username}`}>
                                Manage
                              </Button>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="rooms" className="mt-0">
              <Card>
                <CardHeader>
                  <CardTitle>Active Chat Rooms</CardTitle>
                  <CardDescription>View all active rooms and their creators</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    {mockActiveRooms.map((room) => (
                      <div
                        key={room.name}
                        className="flex items-center justify-between p-3 rounded-md border hover-elevate"
                        data-testid={`active-room-${room.name}`}
                      >
                        <div className="space-y-1">
                          <h4 className="font-medium">{room.name}</h4>
                          <div className="text-sm text-muted-foreground">
                            Creator: <UserDisplay username={room.creator} role={room.creatorRole} />
                          </div>
                        </div>
                        <div className="flex items-center gap-3">
                          <span className="text-sm text-muted-foreground">{room.members} members</span>
                          <Button variant="outline" size="sm" data-testid={`action-join-${room.name}`}>
                            Join
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="closed" className="mt-0">
              <Card>
                <CardHeader>
                  <CardTitle>Closed Chat Rooms</CardTitle>
                  <CardDescription>View message history from closed rooms</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    {mockClosedRooms.map((room) => (
                      <div
                        key={room.id}
                        className="flex items-center justify-between p-3 rounded-md border hover-elevate"
                        data-testid={`closed-room-${room.id}`}
                      >
                        <div className="space-y-1">
                          <h4 className="font-medium">{room.name}</h4>
                          <div className="text-sm text-muted-foreground">
                            Closed: {room.closedDate} • {room.messageCount} messages
                          </div>
                        </div>
                        <Button variant="outline" size="sm" data-testid={`action-view-history-${room.id}`}>
                          View History
                        </Button>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </div>
        </Tabs>
      </DialogContent>
    </Dialog>
  );
}
