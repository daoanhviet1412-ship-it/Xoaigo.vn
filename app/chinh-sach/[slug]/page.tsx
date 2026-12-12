import type { Metadata } from "next";
import { notFound } from "next/navigation";
import SiteHeader from "@/components/site/SiteHeader";
import SiteFooter from "@/components/site/SiteFooter";
import { LEGAL_DOCS, getLegalDoc, getLegalHtml } from "@/lib/legal";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return LEGAL_DOCS.map((doc) => ({ slug: doc.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const doc = getLegalDoc((await params).slug);
  return doc ? { title: `${doc.title} – Xoài Go`, description: doc.summary } : {};
}

export default async function PolicyPage({ params }: Props) {
  const doc = getLegalDoc((await params).slug);
  if (!doc) notFound();

  return (
    <main>
      <SiteHeader active="/chinh-sach" />
      <article className="legal-page wrap">
        <a className="legal-back" href="/chinh-sach">← Tất cả chính sách</a>
        <span className="eyebrow">{doc.code}</span>
        <h1>{doc.title}</h1>
        <p className="legal-meta">Phiên bản {doc.version} · Ngày áp dụng / hiệu lực: {doc.effectiveDate}</p>
        {/* Nội dung chuyển từ bản Word đã duyệt, nằm trong repo (không nhận từ người dùng). */}
        <div className="legal-body" dangerouslySetInnerHTML={{ __html: getLegalHtml(doc.slug) }} />
      </article>
      <SiteFooter />
    </main>
  );
}
