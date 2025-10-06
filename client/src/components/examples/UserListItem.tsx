import UserListItem from "../UserListItem";

export default function UserListItemExample() {
  return (
    <div className="p-4 bg-card space-y-1 max-w-xs">
      <UserListItem
        username="Levi3727"
        role="owner"
        isOnline={true}
        canManage={false}
      />
      <UserListItem
        username="AdminUser"
        role="coowner"
        isOnline={true}
        canManage={true}
        onKick={() => console.log("Kick")}
        onBan={() => console.log("Ban")}
        onReport={() => console.log("Report")}
      />
      <UserListItem
        username="JohnDoe"
        isOnline={true}
        canManage={true}
        onKick={() => console.log("Kick")}
        onBan={() => console.log("Ban")}
        onReport={() => console.log("Report")}
      />
      <UserListItem
        username="JaneSmith"
        isOnline={false}
        canManage={false}
        onReport={() => console.log("Report")}
      />
    </div>
  );
}
