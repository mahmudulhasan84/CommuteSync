import { AppError } from "./errors";

export const MAX_ID_IMAGE_BYTES = 1 * 1024 * 1024; // 1 MB (H-02)

export type AllowedImageMime = "image/jpeg" | "image/png";

/**
 * Detects JPG/PNG from REAL magic bytes inside the uploaded buffer.
 * Never trusts file extension or client-supplied Content-Type header.
 */
export function detectAllowedImageMime(bytes: Uint8Array): AllowedImageMime | null {
  if (bytes.length < 8) return null;
  // JPEG signature: FF D8 FF
  if (bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff) {
    return "image/jpeg";
  }
  // PNG signature: 89 50 4E 47 0D 0A 1A 0A
  if (
    bytes[0] === 0x89 &&
    bytes[1] === 0x50 &&
    bytes[2] === 0x4e &&
    bytes[3] === 0x47 &&
    bytes[4] === 0x0d &&
    bytes[5] === 0x0a &&
    bytes[6] === 0x1a &&
    bytes[7] === 0x0a
  ) {
    return "image/png";
  }
  return null;
}

export function validateIdUpload(input: {
  consentGiven: boolean;
  bytes: Uint8Array;
  hasExistingPending: boolean;
}): { mime: AllowedImageMime } {
  if (!input.consentGiven) {
    throw new AppError(422, "CONSENT_REQUIRED", "আইডি কার্ড আপলোড করার আগে সম্মতি দিতে হবে।");
  }
  if (input.hasExistingPending) {
    throw new AppError(409, "PENDING_EXISTS", "তোমার একটি আবেদন ইতিমধ্যে যাচাইয়ের অপেক্ষায় আছে।");
  }
  if (input.bytes.byteLength === 0) {
    throw new AppError(422, "EMPTY_FILE", "একটি বৈধ JPG বা PNG ছবি নির্বাচন করো।");
  }
  if (input.bytes.byteLength > MAX_ID_IMAGE_BYTES) {
    throw new AppError(422, "FILE_TOO_LARGE", "ছবির আকার ১ MB-এর বেশি হতে পারবে না।");
  }
  const mime = detectAllowedImageMime(input.bytes);
  if (!mime) {
    throw new AppError(422, "INVALID_FILE_TYPE", "শুধুমাত্র আসল JPG বা PNG ছবি গ্রহণ করা হয়।");
  }
  return { mime };
}

export function validateIdDecision(input: {
  currentStatus: "PENDING" | "APPROVED" | "REJECTED";
  decision: "APPROVED" | "REJECTED";
  reason?: string;
}): { nextStatus: "APPROVED" | "REJECTED"; wipeImage: true; cleanReason: string | null } {
  if (input.currentStatus !== "PENDING") {
    throw new AppError(409, "ALREADY_DECIDED", "এই আবেদনে ইতিমধ্যে সিদ্ধান্ত নেওয়া হয়েছে।");
  }
  const trimmedReason = input.reason?.trim() ?? "";
  if (input.decision === "REJECTED" && trimmedReason.length < 3) {
    throw new AppError(422, "REASON_REQUIRED", "আবেদন বাতিল করতে কারণ উল্লেখ করা বাধ্যতামূলক।");
  }
  return {
    nextStatus: input.decision,
    wipeImage: true, // H-02: Always delete image after decision
    cleanReason: trimmedReason || null,
  };
}
