import type { Locale } from "./i18n";

const BENGALI_REGEX = /[\u0980-\u09FF]/;

const ERROR_MESSAGES: Record<string, { en: string; bn: string }> = {
  MISSING_CREDENTIALS: {
    en: "Please enter both email and password.",
    bn: "ইমেইল ও পাসওয়ার্ড দাও।",
  },
  INVALID_CREDENTIALS: {
    en: "Invalid email or password.",
    bn: "ইমেইল বা পাসওয়ার্ড সঠিক নয়।",
  },
  ACCOUNT_SUSPENDED: {
    en: "Your account has been suspended.",
    bn: "তোমার অ্যাকাউন্টটি স্থগিত করা হয়েছে।",
  },
  EMAIL_NOT_VERIFIED: {
    en: "Please verify your email using the 6-digit OTP sent to your inbox first.",
    bn: "আগে তোমার ইমেইলে পাঠানো ৬ সংখ্যার OTP দিয়ে ইমেইল যাচাই করো।",
  },
  UNVERIFIED: {
    en: "This account is not verified yet.",
    bn: "এই অ্যাকাউন্টটি ভেরিফায়েড নয়।",
  },
  NOT_MODERATOR: {
    en: "This account does not have moderator access. Only authorized moderators can sign in here.",
    bn: "এই অ্যাকাউন্টটি মডারেটর নয়। শুধু অনুমোদিত মডারেটরই এখানে লগইন করতে পারবেন।",
  },
  INVALID_ID_NUMBER: {
    en: "Please enter a valid student or employee ID number.",
    bn: "সঠিক শিক্ষার্থী বা কর্মী আইডি নম্বর দাও।",
  },
  FILE_REQUIRED: {
    en: "Please upload a JPG or PNG photo of your ID card.",
    bn: "আইডি কার্ডের JPG বা PNG ছবি আপলোড করো।",
  },
  EXISTING_PENDING: {
    en: "You already have an ID verification request pending review.",
    bn: "তোমার একটি আবেদন ইতিমধ্যে যাচাইয়ের অপেক্ষায় আছে।",
  },
  PENDING_REVIEW_EXISTS: {
    en: "You already have an ID verification request pending review.",
    bn: "তোমার একটি আবেদন ইতিমধ্যে যাচাইয়ের অপেক্ষায় আছে।",
  },
  INVALID_OTP: {
    en: "Invalid or expired OTP code.",
    bn: "OTP কোডটি সঠিক নয় বা মেয়াদ শেষ হয়ে গেছে।",
  },
  OTP_EXPIRED: {
    en: "Your OTP has expired. Please request a new code.",
    bn: "OTP কোডের মেয়াদ শেষ। অনুগ্রহ করে নতুন কোড নাও।",
  },
  RATE_LIMITED: {
    en: "Too many attempts. Please wait a moment and try again.",
    bn: "অনেকবার চেষ্টা করা হয়েছে। একটু অপেক্ষা করে আবার চেষ্টা করো।",
  },
  UNAUTHORIZED: {
    en: "Please sign in to continue.",
    bn: "এগিয়ে যেতে লগইন করো।",
  },
  FORBIDDEN: {
    en: "You do not have permission to perform this action.",
    bn: "এই কাজটি করার অনুমতি তোমার নেই।",
  },
};

export function localizeApiError(
  error: { code?: string; message?: string } | undefined | null,
  locale: Locale,
  fallbackEn = "Something went wrong. Please try again.",
  fallbackBn = "কিছু একটা সমস্যা হয়েছে। আবার চেষ্টা করো।"
): string {
  const code = error?.code?.trim().toUpperCase();
  if (code && ERROR_MESSAGES[code]) {
    return ERROR_MESSAGES[code][locale];
  }

  const raw = error?.message?.trim();
  if (!raw) {
    return locale === "en" ? fallbackEn : fallbackBn;
  }

  if (locale === "en" && BENGALI_REGEX.test(raw)) {
    if (raw.includes("অপেক্ষায়") || raw.includes("ইতিমধ্যে")) {
      return ERROR_MESSAGES.EXISTING_PENDING.en;
    }
    if (raw.includes("OTP") || raw.includes("ওটিপি")) {
      return ERROR_MESSAGES.EMAIL_NOT_VERIFIED.en;
    }
    if (raw.includes("মডারেটর")) {
      return ERROR_MESSAGES.NOT_MODERATOR.en;
    }
    if (raw.includes("পাসওয়ার্ড") || raw.includes("ইমেইল")) {
      return ERROR_MESSAGES.INVALID_CREDENTIALS.en;
    }
    return fallbackEn;
  }

  return raw;
}
