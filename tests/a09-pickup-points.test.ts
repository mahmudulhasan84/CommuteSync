import { describe, expect, it } from "vitest";
import { PrismaClient } from "@prisma/client";
import { haversineMeters } from "../packages/core/src";

describe("A-09: Approved Pickup Points", () => {
  it("detects existing stops within 50m and excludes unapproved stops from default selection", async () => {
    const prisma = new PrismaClient();
    try {
      // Kuril is ~23.8203, 90.4214; point ~10m away should be <= 50m
      expect(haversineMeters(23.8203, 90.4214, 23.82035, 90.42145)).toBeLessThanOrEqual(50);

      const unapproved = await prisma.stop.create({
        data: {
          code: `test-unapproved-${Date.now()}`,
          nameEn: "Unapproved Test Stop",
          nameBn: "অননুমোদিত টেস্ট স্টপ",
          lat: 23.799,
          lng: 90.43,
          isApproved: false,
        },
      });

      try {
        const approvedList = await prisma.stop.findMany({
          where: { isApproved: true },
        });
        expect(approvedList.some((s) => s.id === unapproved.id)).toBe(false);
      } finally {
        await prisma.stop.delete({ where: { id: unapproved.id } });
      }
    } finally {
      await prisma.$disconnect();
    }
  });
});
