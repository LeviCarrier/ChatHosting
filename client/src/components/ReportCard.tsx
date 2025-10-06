import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import UserDisplay, { type UserRole } from "./UserDisplay";
import { AlertCircle } from "lucide-react";

interface ReportCardProps {
  reporterId: string;
  reporterUsername: string;
  reporterRole?: UserRole;
  reportedUsername: string;
  reportedRole?: UserRole;
  reason: string;
  timestamp: string;
  onDismiss?: () => void;
  onTakeAction?: () => void;
}

export default function ReportCard({
  reporterUsername,
  reporterRole,
  reportedUsername,
  reportedRole,
  reason,
  timestamp,
  onDismiss,
  onTakeAction,
}: ReportCardProps) {
  return (
    <Card data-testid="card-report">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-2">
            <AlertCircle className="w-4 h-4 text-destructive" />
            <span className="text-sm font-medium">User Report</span>
          </div>
          <span className="text-xs text-muted-foreground font-mono">{timestamp}</span>
        </div>
      </CardHeader>
      
      <CardContent className="space-y-3">
        <div className="grid grid-cols-2 gap-4 text-sm">
          <div>
            <span className="text-muted-foreground">Reporter:</span>
            <div className="mt-1">
              <UserDisplay username={reporterUsername} role={reporterRole} />
            </div>
          </div>
          <div>
            <span className="text-muted-foreground">Reported:</span>
            <div className="mt-1">
              <UserDisplay username={reportedUsername} role={reportedRole} />
            </div>
          </div>
        </div>
        
        <div>
          <span className="text-sm text-muted-foreground">Reason:</span>
          <p className="mt-1 text-sm">{reason}</p>
        </div>
      </CardContent>
      
      <CardFooter className="gap-2 flex-wrap">
        <Button variant="outline" onClick={onDismiss} data-testid="button-dismiss">
          Dismiss
        </Button>
        <Button variant="destructive" onClick={onTakeAction} data-testid="button-action">
          Take Action
        </Button>
      </CardFooter>
    </Card>
  );
}
