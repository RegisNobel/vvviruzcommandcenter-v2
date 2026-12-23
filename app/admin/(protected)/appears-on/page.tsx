export const dynamic = "force-dynamic";

import {AppearsOnSettingsPanel} from "@/components/appears-on-settings-panel";
import {readAllAppearsOn} from "@/lib/repositories/appears-on";

export default async function AdminAppearsOnPage() {
  const records = await readAllAppearsOn();

  return (
    <main className="mx-auto max-w-[1600px] space-y-6 px-4 py-6 sm:px-6 lg:px-8">
      <AppearsOnSettingsPanel records={records} />
    </main>
  );
}
