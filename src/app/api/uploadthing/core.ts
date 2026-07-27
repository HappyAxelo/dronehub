import { createUploadthing, type FileRouter } from "uploadthing/next";
import { UploadThingError } from "uploadthing/server";
import { getCurrentUser } from "@/lib/session";

const f = createUploadthing();

const ADMIN_ROLES = ["admin", "editor", "researcher"];

/** Only signed-in admin users may upload. */
async function requireUploader() {
  const user = await getCurrentUser();
  if (!user || !ADMIN_ROLES.includes(user.role)) {
    throw new UploadThingError("Unauthorized");
  }
  return { userId: user.id };
}

export const ourFileRouter = {
  // Images for covers, drones, people, gallery.
  imageUploader: f({ image: { maxFileSize: "8MB", maxFileCount: 1 } })
    .middleware(() => requireUploader())
    .onUploadComplete(({ file }) => {
      return { url: file.ufsUrl };
    }),

  // Larger media: mission / training videos.
  mediaUploader: f({
    image: { maxFileSize: "8MB", maxFileCount: 1 },
    video: { maxFileSize: "256MB", maxFileCount: 1 },
  })
    .middleware(() => requireUploader())
    .onUploadComplete(({ file }) => {
      return { url: file.ufsUrl };
    }),
} satisfies FileRouter;

export type OurFileRouter = typeof ourFileRouter;
