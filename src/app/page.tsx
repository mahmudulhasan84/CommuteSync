import React from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { HeroSection } from "@/components/HeroSection";
import { RouteMatcherSection } from "@/components/RouteMatcherSection";
import { TrustServicesSection } from "@/components/TrustServicesSection";
import { CostCalculatorSection } from "@/components/CostCalculatorSection";
import { RolePreviewSection } from "@/components/RolePreviewSection";

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <RouteMatcherSection />
        <TrustServicesSection />
        <CostCalculatorSection />
        <RolePreviewSection />
      </main>
      <Footer />
    </div>
  );
}
