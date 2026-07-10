import type { Metadata } from "next";
import { ComfortPlanningSection } from "@/components/salam-georgia/home/ComfortPlanningSection";
import { ExperienceFlowSection } from "@/components/salam-georgia/home/ExperienceFlowSection";
import { FaqSection } from "@/components/salam-georgia/home/FaqSection";
import { FinalCtaSection } from "@/components/salam-georgia/home/FinalCtaSection";
import { HeroSection } from "@/components/salam-georgia/home/HeroSection";
import { PlanningIntroSection } from "@/components/salam-georgia/home/PlanningIntroSection";
import { PrivateToursSection } from "@/components/salam-georgia/home/PrivateToursSection";
import { TripPlannerSection } from "@/components/salam-georgia/home/TripPlannerSection";
import { TrustStripSection } from "@/components/salam-georgia/home/TrustStripSection";

export const metadata: Metadata = {
  title: "Salam Georgia Tours | Private Georgia Trips for Gulf Travelers",
  description:
    "Plan private, family-friendly Georgia tours for Gulf travelers with custom itineraries, driver-guide support, airport transfers, and halal-friendly travel guidance.",
  openGraph: {
    title: "Salam Georgia Tours",
    description:
      "Comfortable private Georgia trips for families and travelers from Saudi Arabia, UAE, Qatar, Kuwait, Bahrain, and Oman.",
  },
};

export default function SalamGeorgiaToursPage() {
  return (
    <main className="min-h-screen bg-[#fbf4e6] text-[#211913]">
      <HeroSection />
      <TrustStripSection />
      <PlanningIntroSection />
      <ExperienceFlowSection />
      <PrivateToursSection />
      <ComfortPlanningSection />
      <TripPlannerSection />
      <FaqSection />
      <FinalCtaSection />
    </main>
  );
}
