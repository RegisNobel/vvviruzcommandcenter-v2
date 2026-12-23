export const dynamic = "force-dynamic";

import {CommandCenterNav} from "@/components/command-center-nav";
import {requireAuthenticatedAdminSession} from "@/lib/auth/server";
import {prisma} from "@/lib/db/prisma";

export default async function ProtectedAdminLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  await requireAuthenticatedAdminSession();

  const [releases, artists, unmatchedMappings, pendingBarz, openCommissions] =
    await Promise.all([
      prisma.release
        .findMany({
          where: {catalogScope: "VVVIRUZ"},
          orderBy: [{updatedOn: "desc"}],
          take: 60,
          select: {id: true, title: true, slug: true, isPublished: true}
        })
        .catch(() => []),
      prisma.artistProfile
        .findMany({
          orderBy: [{displayName: "asc"}],
          take: 30,
          select: {id: true, displayName: true, slug: true}
        })
        .catch(() => []),
      prisma.analyticsImportRow
        .count({where: {mappingStatus: {in: ["UNMATCHED", "UNREVIEWED", "SUGGESTED", "CONFLICT"]}}})
        .catch(() => 0),
      prisma.breakingBarzSubmission
        .count({where: {status: "pending"}})
        .catch(() => 0),
      prisma.commissionRequest
        .count({where: {status: {in: ["new", "in_review"]}}})
        .catch(() => 0)
    ]);

  return (
    <div className="admin-signal-scope min-h-screen bg-app">
      <CommandCenterNav
        artists={artists}
        badges={{
          openCommissions,
          pendingBarz,
          unmatchedMappings
        }}
        releases={releases}
      />
      <div className="lg:pl-64">{children}</div>
    </div>
  );
}
