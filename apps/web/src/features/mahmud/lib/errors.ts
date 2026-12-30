export type HttpStatus = 400 | 401 | 403 | 404 | 409 | 422 | 429 | 500 | 502;

export interface ApiErrorBody {
  error: {
    code: string;
    message: string;
  };
}

export class AppError extends Error {
  readonly status: HttpStatus;
  readonly code: string;

  constructor(status: HttpStatus, code: string, messageBn: string) {
    super(messageBn);
    this.status = status;
    this.code = code;
  }

  toBody(): ApiErrorBody {
    return {
      error: {
        code: this.code,
        message: this.message,
      },
    };
  }
}

export function apiError(status: HttpStatus, code: string, messageBn: string): ApiErrorBody {
  return { error: { code, message: messageBn } };
}

export function jsonError(status: HttpStatus, code: string, messageBn: string): Response {
  return Response.json(apiError(status, code, messageBn), {
    status,
    headers: {
      "Cache-Control": "no-store",
    },
  });
}

export function jsonOk<T>(data: T, status = 200): Response {
  return Response.json(data, {
    status,
    headers: {
      "Cache-Control": "no-store",
    },
  });
}

export const COMMON_ERRORS = {
  UNAUTHORIZED: () => apiError(401, "UNAUTHORIZED", "দয়া করে আগে লগইন করো।"),
  VERIFY_FIRST: () => apiError(403, "VERIFY_REQUIRED", "আগে প্রাতিষ্ঠানিক পরিচয় যাচাই করো।"),
  SUSPENDED: () => apiError(403, "ACCOUNT_SUSPENDED", "তোমার অ্যাকাউন্টটি স্থগিত করা হয়েছে।"),
  FORBIDDEN: () => apiError(403, "FORBIDDEN", "এই কাজটি করার অনুমতি তোমার নেই।"),
  NOT_FOUND: () => apiError(404, "NOT_FOUND", "তথ্যটি পাওয়া যায়নি।"),
  CONFLICT: (msg = "এই তথ্যটি ইতিমধ্যে প্রক্রিয়াজাত হয়েছে।") => apiError(409, "CONFLICT", msg),
};
