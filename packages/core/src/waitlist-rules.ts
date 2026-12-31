export const WAITLIST_NOTIFY_WINDOW_MS = 15 * 60 * 1000;

export interface WaitlistCandidateInput {
  id: string;
  userId: string;
  fromSeq: number;
  toSeq: number;
  status: string;
  createdAt: Date;
  notifiedAt?: Date | null;
}

export interface WaitlistSegmentState {
  fromSeq: number;
  toSeq: number;
  seatsLeft: number;
}

export function hasFullPathSeats(
  segments: WaitlistSegmentState[],
  fromSeq: number,
  toSeq: number
): boolean {
  for (let seq = fromSeq; seq < toSeq; seq++) {
    const seg = segments.find((s) => s.fromSeq === seq && s.toSeq === seq + 1);
    if (!seg || seg.seatsLeft < 1) return false;
  }
  return true;
}

/**
 * A-10: Picks the first WAITING entry in FIFO order whose entire [fromSeq, toSeq)
 * path has seatsLeft >= 1, and identifies any NOTIFIED entries past the 15-minute window.
 */
export function pickNextWaitlistCandidate(
  entries: WaitlistCandidateInput[],
  segments: WaitlistSegmentState[],
  nowUtc: Date = new Date()
): {
  expiredNotifiedIds: string[];
  nextCandidate: WaitlistCandidateInput | null;
} {
  const expiredNotifiedIds = entries
    .filter(
      (e) =>
        e.status === "NOTIFIED" &&
        e.notifiedAt != null &&
        nowUtc.getTime() - e.notifiedAt.getTime() > WAITLIST_NOTIFY_WINDOW_MS
    )
    .map((e) => e.id);

  // If a currently valid NOTIFIED entry is still within 15 min, do not notify another yet
  const activeNotified = entries.some(
    (e) =>
      e.status === "NOTIFIED" &&
      !expiredNotifiedIds.includes(e.id)
  );
  if (activeNotified) {
    return { expiredNotifiedIds, nextCandidate: null };
  }

  const orderedWaiting = entries
    .filter((e) => e.status === "WAITING")
    .sort((a, b) => a.createdAt.getTime() - b.createdAt.getTime());

  const nextCandidate =
    orderedWaiting.find((e) => hasFullPathSeats(segments, e.fromSeq, e.toSeq)) ?? null;

  return { expiredNotifiedIds, nextCandidate };
}

export function getTransitFallbackSuggestion() {
  return {
    guaranteed: false,
    messageBn:
      "কোনো বিকল্প কারপুল রাইড পাওয়া যায়নি। অনুগ্রহ করে প্রগতি সরণি/মহাখালী রুটে বাস বা মেট্রোরেল বিবেচনা করুন (সময় বা সিটের নিশ্চয়তা ছাড়া)।",
    messageEn:
      "No alternative carpool ride was found. Consider public bus or metro rail along the corridor (no schedule/seat guarantee).",
  };
}
