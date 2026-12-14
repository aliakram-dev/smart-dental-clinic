import type { Metadata } from "next";
import CtaBanner from "@/components/CtaBanner";
import PageHeader from "@/components/PageHeader";
import Prices from "@/components/Prices";
import { ogBase } from "@/data/seo";
import { pages, routes } from "@/data/clinic";

export const metadata: Metadata = {
  title: pages.prices.title,
  description: pages.prices.description,
  alternates: { canonical: routes.prices },
  openGraph: { ...ogBase, title: pages.prices.title, description: pages.prices.description, url: routes.prices },
};

export default function PricesPage() {
  const { eyebrow, heading, intro } = pages.prices;
  return (
    <>
      <PageHeader eyebrow={eyebrow} heading={heading} intro={intro} />
      <Prices />
      <CtaBanner />
    </>
  );
}
