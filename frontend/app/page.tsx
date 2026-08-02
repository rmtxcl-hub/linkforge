import { redirect } from "next/navigation";
import { FIXTURE_RUN_ID } from "@/lib/fixtures/shared";

// Phase 1 stub: no dashboard/run-list exists yet (that's Phase 2, once a
// backend can actually mint runs). This always redirects to the one fixture
// run at a fixed, obviously-non-production id — never a freshly minted
// runId, since there is no backend to make one real (plan §4 / §6 step 6).
export default function HomePage() {
  redirect(`/run/${FIXTURE_RUN_ID}`);
}
