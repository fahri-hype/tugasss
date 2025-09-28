import { PageHeader } from "@/components/PageHeader";
import { SettingsClient } from "./client";

export default function SettingsPage() {
  return (
    <div className="space-y-6">
      <PageHeader title="Settings" />
      <SettingsClient />
    </div>
  );
}
