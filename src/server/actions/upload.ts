"use server";

import { randomUUID } from "node:crypto";
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { getSessionUserId } from "@/lib/session";
import { checkRateLimit } from "@/lib/rate-limit";

const ALLOWED_TYPES: Record<string, string> = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
};
const MAX_BYTES = 5 * 1024 * 1024;
const UPLOAD_LIMIT = { max: 20, windowSeconds: 60 * 60 };

export interface UploadResult {
  success: boolean;
  url?: string;
  error?: string;
}

/**
 * Local filesystem upload, under public/uploads/<subdir>/. Fine for this
 * single-instance MVP; move to object storage (S3/Cloudinary/etc.) before
 * running more than one app instance, since local disk isn't shared.
 */
export async function uploadImageAction(formData: FormData, subdir: "selfies" | "photos"): Promise<UploadResult> {
  const userId = await getSessionUserId();
  if (!userId) {
    return { success: false, error: "Потрібно увійти в акаунт" };
  }

  const limit = checkRateLimit(`upload:${userId}`, UPLOAD_LIMIT.max, UPLOAD_LIMIT.windowSeconds);
  if (!limit.allowed) {
    return { success: false, error: "Забагато завантажень. Спробуйте пізніше." };
  }

  const file = formData.get("file");
  if (!(file instanceof File)) {
    return { success: false, error: "Файл не знайдено" };
  }
  if (file.size > MAX_BYTES) {
    return { success: false, error: "Файл завеликий (максимум 5 МБ)" };
  }
  const extension = ALLOWED_TYPES[file.type];
  if (!extension) {
    return { success: false, error: "Підтримуються лише JPEG, PNG або WEBP" };
  }

  const dir = path.join(process.cwd(), "public", "uploads", subdir);
  await mkdir(dir, { recursive: true });

  const filename = `${randomUUID()}.${extension}`;
  const bytes = Buffer.from(await file.arrayBuffer());
  await writeFile(path.join(dir, filename), bytes);

  return { success: true, url: `/uploads/${subdir}/${filename}` };
}
