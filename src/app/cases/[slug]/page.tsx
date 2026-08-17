import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

import { CaseDetailPage, caseSlugs, getCaseDetail } from '@widgets/cases-page';

type TProps = {
  params: Promise<{ slug: string }>;
};

export const generateStaticParams = () => caseSlugs.map((slug) => ({ slug }));

export const generateMetadata = async ({ params }: TProps): Promise<Metadata> => {
  const { slug } = await params;
  const caseDetail = getCaseDetail(slug);

  if (!caseDetail) {
    return {};
  }

  return {
    title: `${caseDetail.brand}: кейс | Ханами`,
    description: `${caseDetail.title}. ${caseDetail.introTitle}`,
  };
};

export default async function CaseDetailRoute({ params }: TProps) {
  const { slug } = await params;
  const caseDetail = getCaseDetail(slug);

  if (!caseDetail) {
    notFound();
  }

  return <CaseDetailPage caseDetail={caseDetail} />;
}
