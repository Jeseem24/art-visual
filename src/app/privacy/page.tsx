import React from "react";
import type { Metadata } from "next";
import { LegalPageView } from "@/components/sections/legal/LegalPageView";
import {
  buildLegalPageMetadata,
  fetchLegalPageData,
} from "@/lib/legal/legalPages";

export const revalidate = 10;

export async function generateMetadata(): Promise<Metadata> {
  return buildLegalPageMetadata("privacy");
}

export default async function PrivacyPolicyPage() {
  const data = await fetchLegalPageData("privacy");
  return <LegalPageView data={data} />;
}
