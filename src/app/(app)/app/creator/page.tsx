import { redirect } from "next/navigation";
import { getUser } from "@/lib/auth";
import { CreatorShell } from "./creator-shell";
import {
  creatorHref,
  parseCreatorSection,
  parseFunnelTab,
  parseStudentTab,
} from "./creator-sections";

export default async function CreatorPage({
  searchParams,
}: {
  searchParams: Promise<{ section?: string; onglet?: string }>;
}) {
  const user = await getUser();
  if (!user || user.role !== "creator") redirect("/app");

  const params = await searchParams;
  const section = parseCreatorSection(params.section);
  if (params.section && params.section !== section) redirect("/app/creator");

  const studentOnglet = parseStudentTab(section === "students" ? params.onglet : undefined);
  const funnelOnglet = parseFunnelTab(section === "funnel" ? params.onglet : undefined);

  if (section === "students" && params.onglet && params.onglet !== studentOnglet) {
    redirect("/app/creator?section=students");
  }
  if (section === "funnel" && params.onglet && params.onglet !== funnelOnglet) {
    redirect("/app/creator?section=funnel");
  }
  if (section !== "students" && section !== "funnel" && params.onglet) {
    redirect(creatorHref(section));
  }

  return (
    <CreatorShell section={section} studentOnglet={studentOnglet} funnelOnglet={funnelOnglet} />
  );
}