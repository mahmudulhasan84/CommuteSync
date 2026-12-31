import { describe, it } from "node:test";
import assert from "node:assert/strict";
import {
  isValidBdPhone,
  isValidPassword,
  isEmailDomainAllowed,
  generateOtpCode,
  hashSecretCode,
  checkOtpSendAllowed,
  evaluateOtpAttempt,
  assertAuthorized,
  isSelfAssignableRole,
  validateIdUpload,
  validateIdDecision,
  validateBookingRequest,
  getPassengerCancelOutcome,
  validateHostRideCancel,
  canShowSkipToday,
  canHostCreateWomenOnlyRide,
  assertCanResolveReport,
  validateSameRideReport,
  shouldSendEmailForNotification,
  generateBoardingPin,
  hashBoardingPin,
  verifyBoardingPinAttempt,
  sanitizeBookingForHost,
  SOS_SENT_MESSAGE_BN,
  checkRequiredWebEnv,
  AppError,
} from "./index";
import {
  quoteMaxShare,
  hasOverdue,
  reliabilityOf,
} from "./stubs";

const SECRET = "unit-test-secret-key-not-production";

describe("H-01 Auth & OTP rules", () => {
  it("validates Bangladesh phone numbers", () => {
    assert.equal(isValidBdPhone("01712345678"), true);
    assert.equal(isValidBdPhone("01911223344"), true);
    assert.equal(isValidBdPhone("01212345678"), false);
    assert.equal(isValidBdPhone("0171234567"), false);
    assert.equal(isValidBdPhone("8801712345678"), false);
  });

  it("enforces minimum 8-char password", () => {
    assert.equal(isValidPassword("12345678"), true);
    assert.equal(isValidPassword("1234567"), false);
  });

  it("matches institutional email domains strictly (blocks evil suffix/prefix)", () => {
    assert.equal(isEmailDomainAllowed("s@buet.ac.bd", ["buet.ac.bd"]), true);
    assert.equal(isEmailDomainAllowed("s@BUET.AC.BD", ["buet.ac.bd"]), true);
    assert.equal(isEmailDomainAllowed("s@buet.ac.bd.evil.com", ["buet.ac.bd"]), false);
    assert.equal(isEmailDomainAllowed("s@fakebuet.ac.bd", ["buet.ac.bd"]), false);
  });

  it("enforces 60s resend cooldown and 5/hr limit", () => {
    const now = new Date("2026-12-30T06:00:00Z");
    assert.equal(checkOtpSendAllowed({ lastSentAt: null, sentCountLastHour: 0 }, now).allowed, true);
    const cool = checkOtpSendAllowed({ lastSentAt: new Date(now.getTime() - 20_000), sentCountLastHour: 1 }, now);
    assert.equal(cool.allowed, false);
    const cap = checkOtpSendAllowed({ lastSentAt: new Date(now.getTime() - 120_000), sentCountLastHour: 5 }, now);
    assert.equal(cap.allowed, false);
  });

  it("hashes OTP, validates expiry, and invalidates on 5th wrong attempt", () => {
    const now = new Date("2026-12-30T06:00:00Z");
    const otp = generateOtpCode();
    assert.match(otp, /^\d{6}$/);
    const hash = hashSecretCode(otp, SECRET);
    assert.notEqual(hash, otp);

    assert.equal(
      evaluateOtpAttempt({ hash, expiresAt: new Date(now.getTime() + 60_000), attempts: 0, invalidated: false }, otp, SECRET, now).ok,
      true
    );
    const expired = evaluateOtpAttempt({ hash, expiresAt: new Date(now.getTime() - 1000), attempts: 0, invalidated: false }, otp, SECRET, now);
    assert.equal(expired.ok, false);
    assert.equal(expired.ok ? "" : expired.code, "OTP_EXPIRED");

    const fifth = evaluateOtpAttempt({ hash, expiresAt: new Date(now.getTime() + 60_000), attempts: 4, invalidated: false }, "000000", SECRET, now);
    assert.equal(fifth.ok, false);
    assert.equal(fifth.ok ? false : fifth.invalidate, true);
  });
});

describe("H-02 ID Review rules", () => {
  const realJpg = new Uint8Array([0xff, 0xd8, 0xff, 0xe0, 0, 0, 0, 0, 1, 2]);
  const realPng = new Uint8Array([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a, 0, 0]);
  const fakeExe = new Uint8Array([0x4d, 0x5a, 0x90, 0x00, 0, 0, 0, 0, 0, 0]);

  it("accepts real JPG/PNG magic bytes and rejects fake files / missing consent / >1MB", () => {
    assert.equal(validateIdUpload({ consentGiven: true, bytes: realJpg, hasExistingPending: false }).mime, "image/jpeg");
    assert.equal(validateIdUpload({ consentGiven: true, bytes: realPng, hasExistingPending: false }).mime, "image/png");
    assert.throws(() => validateIdUpload({ consentGiven: false, bytes: realJpg, hasExistingPending: false }), (e: unknown) => e instanceof AppError && e.status === 422);
    assert.throws(() => validateIdUpload({ consentGiven: true, bytes: fakeExe, hasExistingPending: false }), (e: unknown) => e instanceof AppError && e.status === 422);
    assert.throws(() => validateIdUpload({ consentGiven: true, bytes: realJpg, hasExistingPending: true }), (e: unknown) => e instanceof AppError && e.status === 409);
    assert.throws(() => validateIdUpload({ consentGiven: true, bytes: new Uint8Array(1024 * 1024 + 1), hasExistingPending: false }), (e: unknown) => e instanceof AppError && e.status === 422);
  });

  it("requires reason on reject, blocks second decision (409), always wipes image", () => {
    const ok = validateIdDecision({ currentStatus: "PENDING", decision: "APPROVED" });
    assert.equal(ok.wipeImage, true);
    assert.throws(() => validateIdDecision({ currentStatus: "PENDING", decision: "REJECTED", reason: "" }), (e: unknown) => e instanceof AppError && e.status === 422);
    assert.throws(() => validateIdDecision({ currentStatus: "APPROVED", decision: "REJECTED", reason: "late" }), (e: unknown) => e instanceof AppError && e.status === 409);
  });
});

describe("H-03 Role & Guard rules", () => {
  it("enforces exact guard order and hides cross-institution records with 404", () => {
    assert.throws(() => assertAuthorized(null), (e: unknown) => e instanceof AppError && e.status === 401);
    assert.throws(() => assertAuthorized({ userId: "u1", institutionId: "i1", status: "SUSPENDED", roles: ["PASSENGER"] }), (e: unknown) => e instanceof AppError && e.status === 403);
    assert.throws(() => assertAuthorized({ userId: "u1", institutionId: "i1", status: "PENDING", roles: ["PASSENGER"] }), (e: unknown) => e instanceof AppError && e.status === 403);
    assert.throws(() => assertAuthorized({ userId: "u1", institutionId: "i1", status: "VERIFIED", roles: ["PASSENGER"] }, { requiredRole: "MODERATOR" }), (e: unknown) => e instanceof AppError && e.status === 403);
    assert.throws(() => assertAuthorized({ userId: "u1", institutionId: "i1", status: "VERIFIED", roles: ["PASSENGER"] }, { targetInstitutionId: "i2" }), (e: unknown) => e instanceof AppError && e.status === 404);
    assert.equal(isSelfAssignableRole("MODERATOR"), false);
    assert.equal(isSelfAssignableRole("HOST"), true);
  });
});

describe("H-04, H-05, H-10, H-13 Booking, Cancel & Safety rules", () => {
  const now = new Date("2026-12-30T01:00:00Z"); // 07:00 AM Asia/Dhaka
  const base = {
    userId: "p1",
    userStatus: "VERIFIED" as const,
    userGender: "FEMALE" as const,
    rideHostId: "h1",
    rideStatus: "SCHEDULED" as const,
    rideDepartureAt: new Date("2026-12-30T04:00:00Z"), // 10:00 AM Asia/Dhaka (3h away)
    rideWomenOnly: true,
    totalStops: 5,
    fromSeq: 1,
    toSeq: 3,
    isBlockedEitherWay: false,
    hasOverdue: false,
    hasActiveBookingSameRide: false,
    hasAcceptedBookingWithin60Min: false,
    segmentSeatsLeft: [2, 1],
    now,
  };

  it("passes all 9 checks when valid and rejects every violation in order", () => {
    assert.equal(validateBookingRequest(base).ok, true);
    assert.throws(() => validateBookingRequest({ ...base, userStatus: "PENDING" }), (e: unknown) => e instanceof AppError && e.status === 403);
    assert.throws(() => validateBookingRequest({ ...base, rideStatus: "CANCELLED" }), (e: unknown) => e instanceof AppError && e.status === 409);
    assert.throws(() => validateBookingRequest({ ...base, userId: "h1" }), (e: unknown) => e instanceof AppError && e.status === 422);
    assert.throws(() => validateBookingRequest({ ...base, isBlockedEitherWay: true }), (e: unknown) => e instanceof AppError && e.status === 404);
    assert.throws(() => validateBookingRequest({ ...base, userGender: "MALE" }), (e: unknown) => e instanceof AppError && e.status === 404);
    assert.throws(() => validateBookingRequest({ ...base, fromSeq: 3, toSeq: 3 }), (e: unknown) => e instanceof AppError && e.status === 422);
    assert.throws(() => validateBookingRequest({ ...base, hasOverdue: true }), (e: unknown) => e instanceof AppError && e.code === "OVERDUE_BALANCE");
    assert.throws(() => validateBookingRequest({ ...base, hasActiveBookingSameRide: true }), (e: unknown) => e instanceof AppError && e.status === 409);
    assert.throws(() => validateBookingRequest({ ...base, hasAcceptedBookingWithin60Min: true }), (e: unknown) => e instanceof AppError && e.code === "TIME_OVERLAP");
    assert.throws(() => validateBookingRequest({ ...base, segmentSeatsLeft: [1, 0] }), (e: unknown) => e instanceof AppError && e.code === "NO_SEATS_LEFT");
  });

  it("handles 2-hour cancel rule, Skip Today, and host cancel reason", () => {
    const early = getPassengerCancelOutcome({ status: "ACCEPTED", departureAt: new Date("2026-12-30T04:00:00Z"), now });
    assert.equal(early.releaseSeats, true);
    assert.equal(early.lateCancel, false);

    const late = getPassengerCancelOutcome({ status: "ACCEPTED", departureAt: new Date("2026-12-30T02:00:00Z"), cancelReason: "SKIP_TODAY", now });
    assert.equal(late.lateCancel, true);
    assert.equal(late.cancelReason, "SKIP_TODAY");

    const reqCancel = getPassengerCancelOutcome({ status: "REQUESTED", departureAt: new Date("2026-12-30T01:30:00Z"), now });
    assert.equal(reqCancel.releaseSeats, false);
    assert.equal(reqCancel.lateCancel, false);

    assert.equal(canShowSkipToday({ status: "ACCEPTED", departureAt: new Date("2026-12-30T04:00:00Z"), now }), true);
    assert.equal(canShowSkipToday({ status: "ACCEPTED", departureAt: new Date("2026-12-31T04:00:00Z"), now }), false);
    assert.throws(() => validateHostRideCancel(""), (e: unknown) => e instanceof AppError && e.status === 422);
    assert.equal(canHostCreateWomenOnlyRide("MALE"), false);
    assert.equal(canHostCreateWomenOnlyRide("FEMALE"), true);
  });
});

describe("H-06, H-07, H-09, H-11, H-12 & shared stubs", () => {
  it("prevents moderator self-resolution and non-participant reporting", () => {
    assert.throws(() => assertCanResolveReport({ moderatorId: "m1", reporterId: "m1", targetUserId: "u2" }), (e: unknown) => e instanceof AppError && e.status === 403);
    assert.throws(() => validateSameRideReport({ reporterId: "u1", targetUserId: "u3", participantIds: ["u1", "u2"], category: "HARASSMENT" }), (e: unknown) => e instanceof AppError && e.status === 403);
    validateSameRideReport({ reporterId: "u1", targetUserId: "u2", participantIds: ["u1", "u2"], category: "PUNCTUALITY" });
  });

  it("checks email notification whitelist", () => {
    assert.equal(shouldSendEmailForNotification("OTP"), true);
    assert.equal(shouldSendEmailForNotification("SOS_ALERT"), true);
    assert.equal(shouldSendEmailForNotification("BOOKING_REQUESTED"), false);
  });

  it("verifies Boarding PIN window, wrong host block, 5-attempt lockout, and strips PIN for host", () => {
    const dep = new Date("2026-12-30T04:00:00Z");
    const pin = generateBoardingPin();
    assert.match(pin, /^\d{4}$/);
    const expectedHash = hashBoardingPin(pin, SECRET);

    assert.throws(() => verifyBoardingPinAttempt({ bookingStatus: "ACCEPTED", rideDepartureAt: dep, hostId: "h1", actorUserId: "h2", expectedHash, pinInput: pin, attempts: 0, lockedUntil: null, secret: SECRET, now: new Date(dep.getTime() - 10 * 60_000) }), (e: unknown) => e instanceof AppError && e.status === 403);
    assert.equal(verifyBoardingPinAttempt({ bookingStatus: "ACCEPTED", rideDepartureAt: dep, hostId: "h1", actorUserId: "h1", expectedHash, pinInput: pin, attempts: 0, lockedUntil: null, secret: SECRET, now: new Date(dep.getTime() - 15 * 60_000) }).ok, true);
    const locked = verifyBoardingPinAttempt({ bookingStatus: "ACCEPTED", rideDepartureAt: dep, hostId: "h1", actorUserId: "h1", expectedHash, pinInput: "0000", attempts: 4, lockedUntil: null, secret: SECRET, now: new Date(dep.getTime() - 15 * 60_000) });
    assert.equal(locked.ok, false);
    assert.ok(!locked.ok && locked.nextLockedUntil !== null);

    const safeHostBooking = sanitizeBookingForHost({ id: "b1", pin: "1234", pinHash: "abc", status: "ACCEPTED" });
    assert.equal("pin" in safeHostBooking, false);
    assert.equal("pinHash" in safeHostBooking, false);
  });

  it("keeps SOS copy safe and never promises help is on the way", () => {
    assert.equal(SOS_SENT_MESSAGE_BN.includes("সাহায্য আসছে"), false);
    assert.equal(SOS_SENT_MESSAGE_BN.includes("৯৯৯"), true);
  });

  it("validates required env keys and exact stub return values", async () => {
    assert.equal(checkRequiredWebEnv({}).ok, false);
    assert.equal(await quoteMaxShare("r1", 0, 1), 0);
    assert.equal(await hasOverdue("u1"), false);
    assert.equal(await reliabilityOf("u1"), 0.8);
  });
});
