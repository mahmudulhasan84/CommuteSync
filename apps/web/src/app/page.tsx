import React from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { HeroSection } from "@/components/HeroSection";
import { CostCalculatorSection } from "@/components/CostCalculatorSection";
import { TrustServicesSection } from "@/components/TrustServicesSection";
import { RolePreviewSection } from "@/components/RolePreviewSection";
import { RouteMatcherSection } from "@/components/RouteMatcherSection";

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <CostCalculatorSection />
        <TrustServicesSection />
        <RolePreviewSection />
        <RouteMatcherSection />
      </main>
      <Footer />
    </div>
  );
}
