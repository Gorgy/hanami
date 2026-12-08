import Link from "next/link";
import { redirect } from "next/navigation";

import { siteBasePath } from "@shared/config/site";

export default function LegacyRequisitesRoute() {
  if (process.env.NEXT_PUBLIC_STATIC_EXPORT !== "true") {
    redirect("/details");
  }

  return (
    <>
      <meta httpEquiv="refresh" content={`0;url=${siteBasePath}/details/`} />
      <main className="p-6">
        <Link data-testid="legacy-requisites-details-link" href="/details">
          Перейти к реквизитам
        </Link>
      </main>
    </>
  );
}
