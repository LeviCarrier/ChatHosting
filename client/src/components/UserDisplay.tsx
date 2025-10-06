import { cn } from "@/lib/utils";

export type UserRole = "owner" | "coowner" | "default";

interface UserDisplayProps {
  username: string;
  role?: UserRole;
  className?: string;
}

export default function UserDisplay({ username, role = "default", className }: UserDisplayProps) {
  const getRolePrefix = () => {
    if (role === "owner") return "(Owner)";
    if (role === "coowner") return "(Co-Owner)";
    return null;
  };

  const getRoleColor = () => {
    if (role === "owner") return "text-role-owner";
    if (role === "coowner") return "text-role-coowner";
    return "";
  };

  const prefix = getRolePrefix();

  return (
    <span className={cn("inline-flex items-center gap-1.5", className)}>
      {prefix && (
        <span className={cn("text-xs font-bold uppercase tracking-wider", getRoleColor())}>
          {prefix}
        </span>
      )}
      <span className={getRoleColor() || "text-foreground"}>{username}</span>
    </span>
  );
}
