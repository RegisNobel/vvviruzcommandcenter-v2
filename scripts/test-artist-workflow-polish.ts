import assert from "node:assert/strict";

import {
  createEmptyArtistIntakeResponse
} from "../lib/artist-intake";
import {prisma} from "../lib/db/prisma";
import {
  convertArtistIntakeToDraft,
  createArtistIntakeInvite,
  markArtistIntakeReviewed,
  readArtistIntakeForAdmin,
  saveArtistIntakeResponse
} from "../lib/repositories/artist-intakes";
import {
  getArtistFeaturedItemHref,
  isLivePublishedArtistProfile
} from "../lib/artist-profiles";
import {
  createArtistPreviewVersion,
  linkAppearsOnArtistCredit,
  linkReleaseArtistCredit,
  listLinkableAppearsOnForArtist,
  listLinkableVvviruzReleasesForArtist,
  publishArtistProfile,
  readArtistPreviewByToken,
  readArtistPreviewEditorialRelease,
  readArtistProfileForAdmin,
  readPublishedArtistProfile,
  recordArtistProfileApproval,
  revokeArtistPreviewVersion,
  saveArtistProfile,
  unlinkAppearsOnArtistCredit,
  unlinkReleaseArtistCredit
} from "../lib/repositories/artist-profiles";
import {saveAppearsOn} from "../lib/repositories/appears-on";
import {createEmptyRelease} from "../lib/releases";
import {saveRelease} from "../lib/repositories/releases";

const runId = crypto.randomUUID();
const profileId = `workflow-polish-${runId}`;
const sharedArtistId = `workflow-credit-artist-${runId}`;
let sharedReleaseId = "";
let sharedAppearsOnId = "";
let convertedProfileId = "";
let intakeId = "";

async function cleanup() {
  if (intakeId) {
    await prisma.artistIntake.deleteMany({where: {id: intakeId}});
  }
  if (sharedReleaseId) {
    await prisma.release.deleteMany({where: {id: sharedReleaseId}});
  }
  if (sharedAppearsOnId) {
    await prisma.appearsOn.deleteMany({where: {id: sharedAppearsOnId}});
  }
  for (const id of [convertedProfileId, profileId, sharedArtistId].filter(Boolean)) {
    await prisma.artistProfile.deleteMany({where: {id}});
    await prisma.release.deleteMany({
      where: {id: {startsWith: `artist-intake-${intakeId}-`}}
    });
  }
}

async function main() {
try {
  await saveArtistProfile({
    id: profileId,
    slug: `workflow-polish-${runId}`,
    displayName: "Workflow Polish Test",
    privateContactEmail: "",
    longBio: "A test artist profile.",
    differentiator: "A safe workflow test.",
    featuredItems: [],
    featuredStories: [],
    links: []
  });

  const firstPreview = await createArtistPreviewVersion(profileId);
  const firstVersion = await prisma.artistProfileVersion.findFirstOrThrow({
    where: {artistProfileId: profileId, version: firstPreview.version}
  });
  assert(firstVersion.previewExpiresAt);
  await recordArtistProfileApproval({
    artistProfileId: profileId,
    versionId: firstVersion.id,
    decidedByEmail: "",
    notes: "Workflow test approval."
  });
  const approvalWithoutEmail = await prisma.artistProfileApproval.findFirstOrThrow({
    where: {versionId: firstVersion.id}
  });
  assert.equal(approvalWithoutEmail.decidedByEmail, "");
  await publishArtistProfile(profileId, firstVersion.id);
  assert(await readPublishedArtistProfile(`workflow-polish-${runId}`));

  await saveArtistProfile({
    id: profileId,
    slug: `workflow-polish-draft-${runId}`,
    displayName: "Workflow Polish Test",
    privateContactEmail: "artist@example.com",
    longBio: "A newer unpublished draft.",
    differentiator: "A safe workflow test.",
    featuredItems: [],
    featuredStories: [],
    links: []
  });
  const updatePreview = await createArtistPreviewVersion(profileId);
  const profileDuringReview = await prisma.artistProfile.findUniqueOrThrow({
    where: {id: profileId},
    select: {
      workflowStatus: true,
      publishedVersionId: true,
      publishedSlug: true,
      pausedAt: true,
      archivedAt: true
    }
  });
  assert.equal(profileDuringReview.workflowStatus, "AWAITING_APPROVAL");
  assert.equal(
    isLivePublishedArtistProfile(profileDuringReview),
    true,
    "A published artist with a newer draft in review must still expose live collaborator links using publishedSlug."
  );
  assert.equal(profileDuringReview.publishedSlug, `workflow-polish-${runId}`);
  assert.equal(
    isLivePublishedArtistProfile({
      ...profileDuringReview,
      publishedVersionId: null
    }),
    false
  );
  assert.equal(
    isLivePublishedArtistProfile({
      ...profileDuringReview,
      pausedAt: new Date()
    }),
    false
  );
  assert(
    await readPublishedArtistProfile(`workflow-polish-${runId}`),
    "The published snapshot must remain live while an update is reviewed."
  );
  assert.equal(
    await readPublishedArtistProfile(`workflow-polish-draft-${runId}`),
    null,
    "An unpublished draft slug must not become public."
  );

  const supersedingPreview = await createArtistPreviewVersion(profileId);
  assert.equal(
    await readArtistPreviewByToken(updatePreview.token),
    null,
    "A newer preview must invalidate the previous review link."
  );
  const activePreview = await prisma.artistProfileVersion.findFirstOrThrow({
    where: {artistProfileId: profileId, version: supersedingPreview.version}
  });
  await revokeArtistPreviewVersion({
    artistProfileId: profileId,
    versionId: activePreview.id
  });
  assert.equal(await readArtistPreviewByToken(supersedingPreview.token), null);
  assert(await readPublishedArtistProfile(`workflow-polish-${runId}`));

  const invite = await createArtistIntakeInvite({
    artistName: "Converted Intake Test",
    inviteeEmail: "converted@example.com"
  });
  intakeId = invite.id;
  const response = createEmptyArtistIntakeResponse(
    "Converted Intake Test",
    "converted@example.com"
  );
  response.artist.countryCode = "US";
  response.artist.profileImageUrl = "https://example.com/profile.jpg";
  response.artist.profileImageAlt = "Converted Intake Test portrait";
  response.artist.imageRightsConfirmed = true;
  response.artist.soundDescription = "Dense melodic writing.";
  response.artist.differentiator = "Self-produced concept records.";
  response.artist.genres = ["Hip-hop"];
  response.releases[0].title = "Converted Signal";
  response.releases[0].spotifyUrl =
    "https://open.spotify.com/track/converted";
  response.releases[0].coverArtUrl = "https://example.com/cover.jpg";
  response.releases[0].coverArtAlt = "Converted Signal cover";
  response.releases[0].coverArtRightsConfirmed = true;
  response.releases[0].trackSummary = "The recommended starting point.";
  response.submissionConfirmed = true;
  await saveArtistIntakeResponse({
    token: invite.token,
    response,
    submit: true
  });
  await markArtistIntakeReviewed(intakeId);
  convertedProfileId = await convertArtistIntakeToDraft(intakeId);

  const converted = await readArtistIntakeForAdmin(intakeId);
  assert.equal(converted?.status, "CONVERTED");
  assert.equal(converted?.linkedArtistProfileId, convertedProfileId);
  const convertedProfile = await prisma.artistProfile.findUniqueOrThrow({
    where: {id: convertedProfileId},
    include: {primaryReleases: true, versions: true}
  });
  assert.equal(convertedProfile.workflowStatus, "DRAFT");
  assert.equal(convertedProfile.primaryReleases.length, 1);
  assert.equal(convertedProfile.primaryReleases[0]?.isPublished, false);
  assert.equal(convertedProfile.versions.length, 0);

  const sharedRelease = createEmptyRelease({
    title: `Shared Credit Track ${runId.slice(0, 6)}`,
    slug: `shared-credit-track-${runId.slice(0, 8)}`,
    catalog_scope: "VVVIRUZ",
    collaborator: true,
    collaborator_name: "Credit Picker Artist",
    is_published: true
  });
  sharedReleaseId = sharedRelease.id;
  await saveRelease(sharedRelease);

  await saveArtistProfile({
    id: sharedArtistId,
    slug: `credit-picker-artist-${runId.slice(0, 8)}`,
    displayName: "Credit Picker Artist",
    longBio: "Shared credit preview test artist.",
    differentiator: "Tests ReleaseArtistCredit linking.",
    featuredItems: [],
    featuredStories: [],
    links: []
  });

  const linkable = await listLinkableVvviruzReleasesForArtist();
  assert(
    linkable.some((option) => option.id === sharedReleaseId),
    "VVVIRUZ catalog release must appear in linkable options."
  );

  const linked = await linkReleaseArtistCredit({
    artistProfileId: sharedArtistId,
    releaseId: sharedReleaseId,
    role: "COLLABORATOR"
  });
  assert.equal(linked.alreadyLinked, false);
  const duplicateLink = await linkReleaseArtistCredit({
    artistProfileId: sharedArtistId,
    releaseId: sharedReleaseId,
    role: "COLLABORATOR"
  });
  assert.equal(duplicateLink.alreadyLinked, true);
  assert.equal(duplicateLink.id, linked.id);

  const editorAfterLink = await readArtistProfileForAdmin(sharedArtistId);
  assert(editorAfterLink);
  assert.equal(editorAfterLink.releaseCredits.length, 1);
  assert.equal(editorAfterLink.releaseCredits[0]?.releaseId, sharedReleaseId);
  assert(
    editorAfterLink.releaseOptions.some(
      (option) => option.id === sharedReleaseId && option.catalogScope === "VVVIRUZ"
    ),
    "Linked VVVIRUZ release must appear in releaseOptions for Internal editorial release."
  );

  await saveArtistProfile({
    id: sharedArtistId,
    slug: `credit-picker-artist-${runId.slice(0, 8)}`,
    displayName: "Credit Picker Artist",
    longBio: "Shared credit preview test artist.",
    differentiator: "Tests ReleaseArtistCredit linking.",
    featuredItems: [
      {
        itemType: "collaboration",
        eyebrow: "Start Here",
        title: sharedRelease.title,
        subtitle: "2026 · vvviruz feat. Credit Picker Artist",
        description: "Shared release preview check.",
        url: "https://example.com/shared",
        coverArtUrl: "",
        coverArtAlt: "",
        isStartHere: true,
        releaseId: sharedReleaseId
      }
    ],
    featuredStories: [],
    links: []
  });

  const sharedPreview = await createArtistPreviewVersion(sharedArtistId);
  const previewPayload = await readArtistPreviewByToken(sharedPreview.token);
  assert(previewPayload);
  const startHere = previewPayload.profile.featuredItems[0];
  assert(startHere?.editorialRelease);
  assert.equal(
    getArtistFeaturedItemHref(previewPayload.profile, startHere, sharedPreview.token),
    `/preview/artists/${sharedPreview.token}/music/${sharedRelease.slug}`
  );
  const previewEditorial = await readArtistPreviewEditorialRelease(
    sharedPreview.token,
    sharedRelease.slug
  );
  assert(previewEditorial);
  assert.equal(previewEditorial.release.id, sharedReleaseId);

  await unlinkReleaseArtistCredit({
    artistProfileId: sharedArtistId,
    creditId: linked.id
  });
  const editorAfterUnlink = await readArtistProfileForAdmin(sharedArtistId);
  assert.equal(editorAfterUnlink?.releaseCredits.length, 0);

  sharedAppearsOnId = await saveAppearsOn({
    id: `workflow-appears-on-${runId}`,
    title: `Appears On Feature ${runId.slice(0, 6)}`,
    artists: "Credit Picker Artist, vvviruz",
    cover_art_url: "https://example.com/appears-on.jpg",
    spotify_url: "https://open.spotify.com/track/appears-on-test",
    apple_music_url: "",
    youtube_music_url: "",
    youtube_url: "",
    release_date: "2026-12-23",
    is_published: true,
    archived_at: null,
    sort_order: 0
  });
  const linkableAppearsOn = await listLinkableAppearsOnForArtist();
  assert(
    linkableAppearsOn.some((entry) => entry.id === sharedAppearsOnId),
    "Active Appears On track must appear in linkable options."
  );
  const linkedAppearsOn = await linkAppearsOnArtistCredit({
    artistProfileId: sharedArtistId,
    appearsOnId: sharedAppearsOnId,
    role: "FEATURED"
  });
  assert.equal(linkedAppearsOn.alreadyLinked, false);
  const duplicateAppearsOn = await linkAppearsOnArtistCredit({
    artistProfileId: sharedArtistId,
    appearsOnId: sharedAppearsOnId,
    role: "FEATURED"
  });
  assert.equal(duplicateAppearsOn.alreadyLinked, true);
  assert.equal(duplicateAppearsOn.id, linkedAppearsOn.id);
  const editorAfterAppearsOnLink = await readArtistProfileForAdmin(sharedArtistId);
  assert.equal(editorAfterAppearsOnLink?.appearsOnCredits.length, 1);
  assert.equal(
    editorAfterAppearsOnLink?.appearsOnCredits[0]?.appearsOnId,
    sharedAppearsOnId
  );
  await unlinkAppearsOnArtistCredit({
    artistProfileId: sharedArtistId,
    creditId: linkedAppearsOn.id
  });
  const editorAfterAppearsOnUnlink = await readArtistProfileForAdmin(sharedArtistId);
  assert.equal(editorAfterAppearsOnUnlink?.appearsOnCredits.length, 0);

  console.log("Artist workflow polish integration tests passed.");
} finally {
  await cleanup();
}
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
