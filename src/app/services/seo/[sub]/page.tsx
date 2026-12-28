import type { Metadata } from "next";
import { SERVICE_META, SERVICE_PRICE, pageMeta, siteUrl } from "@/components/preview/seo";
import { JsonLd, breadcrumbsLd, faqLd, serviceLd } from "@/components/JsonLd";
import { notFound } from "next/navigation";
import { ServiceDetailView } from "@/components/preview/services/ServiceDetailView";
import { getSeoSub, pvSeoSubs } from "@/components/preview/services/content";

type Props = {
  params: Promise<{ sub: string }>;
};

export async function generateStaticParams() {
  return pvSeoSubs.map((s) => ({ sub: s.path.split("/").pop()! }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { sub } = await params;
  const s = getSeoSub(sub);
  if (!s) return { title: "Service not found | Webgro" };
  const m = SERVICE_META[s.slug] ?? { title: `${s.name} | Webgro`, description: s.short };
  return pageMeta({ ...m, path: s.path });
}

export default async function SeoSubPage({ params }: Props) {
  const { sub } = await params;
  const s = getSeoSub(sub);
  if (!s) notFound();
  return (
    <>
      <JsonLd id="ld-service" data={serviceLd({ slug: s.path.replace("/services/", ""), name: s.name, summary: s.short, price: SERVICE_PRICE[s.slug] })} />
      <JsonLd
        id="ld-breadcrumbs"
        data={breadcrumbsLd([
          { name: "Home", url: siteUrl("/") },
          { name: "Services", url: siteUrl("/services") },
          { name: "SEO", url: siteUrl("/services/seo") },
          { name: s.name, url: siteUrl(s.path) },
        ])}
      />
      {s.faqs.length > 0 && <JsonLd id="ld-faq" data={faqLd(s.faqs)} />}
      <ServiceDetailView key={s.slug} slug={s.slug} />
    </>
  );
}
