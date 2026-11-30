import React from "react";
import type { Metadata } from "next";
import { LegalPageView } from "@/components/sections/legal/LegalPageView";
import {
  buildLegalPageMetadata,
  fetchLegalPageData,
} from "@/lib/legal/legalPages";

export const revalidate = 10;

export async function generateMetadata(): Promise<Metadata> {
  return buildLegalPageMetadata("terms");
}

export default async function TermsAndConditionsPage() {
  const data = await fetchLegalPageData("terms");
  return <LegalPageView data={data} />;
}
