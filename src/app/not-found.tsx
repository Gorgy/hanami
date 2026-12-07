import Link from "next/link";

import { Button } from "@shared/ui/button";

export default function NotFound() {
  return (
    <main className="grid min-h-svh place-items-center bg-cult-surface px-6 py-12 text-center text-cult-slate">
      <title>Страница не найдена | Ханами</title>
      <div>
        <p className="text-sm font-bold text-cult-accent-strong">404</p>
        <h1 className="mt-2 text-[32px] font-bold leading-tight">
          Страница не найдена
        </h1>
        <Button asChild className="mt-6" data-testid="not-found-home-link">
          <Link href="/">На главную</Link>
        </Button>
      </div>
    </main>
  );
}
