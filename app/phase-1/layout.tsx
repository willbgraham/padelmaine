import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Phase 1 - The Outdoor Court",
  description:
    "Phase 1 of Maine Padel Club: a professional flat-floor padel court with all-weather canopy, planned for April 1, 2027 in Portland, Maine. No concrete required - faster installation, lower cost.",
  keywords: [
    "outdoor padel court Maine",
    "padel court Portland",
    "flat floor padel court",
    "padel canopy",
    "Maine padel 2027",
    "padel court installation",
    "padel New England",
  ],
  openGraph: {
    title: "Phase 1: The Outdoor Court | Maine Padel Club",
    description:
      "The first step: a professional outdoor padel court with all-weather canopy coverage, planned for April 1, 2027 in Portland, Maine.",
    url: "https://padelmaine.com/phase-1",
  },
  twitter: {
    title: "Phase 1: The Outdoor Court | Maine Padel Club",
    description:
      "The first step: a professional outdoor padel court with all-weather canopy coverage, planned for April 1, 2027 in Portland, Maine.",
  },
  alternates: {
    canonical: "https://padelmaine.com/phase-1",
  },
};

export default function Phase1Layout({ children }: { children: React.ReactNode }) {
  return children;
}
