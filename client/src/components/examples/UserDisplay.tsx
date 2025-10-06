import UserDisplay from "../UserDisplay";

export default function UserDisplayExample() {
  return (
    <div className="p-6 space-y-4 bg-background">
      <div className="space-y-2">
        <h3 className="text-sm font-medium text-muted-foreground">Owner Role</h3>
        <UserDisplay username="Levi3727" role="owner" />
      </div>
      <div className="space-y-2">
        <h3 className="text-sm font-medium text-muted-foreground">Co-Owner Role</h3>
        <UserDisplay username="AdminUser" role="coowner" />
      </div>
      <div className="space-y-2">
        <h3 className="text-sm font-medium text-muted-foreground">Default User</h3>
        <UserDisplay username="RegularUser" role="default" />
      </div>
    </div>
  );
}
