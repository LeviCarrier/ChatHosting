import ReportCard from "../ReportCard";

export default function ReportCardExample() {
  return (
    <div className="p-6 bg-background max-w-2xl">
      <ReportCard
        reporterId="1"
        reporterUsername="JohnDoe"
        reportedUsername="SpamUser"
        reason="This user is spamming the chat with repeated messages and advertisements."
        timestamp="14:23"
        onDismiss={() => console.log("Dismissed")}
        onTakeAction={() => console.log("Take action")}
      />
    </div>
  );
}
