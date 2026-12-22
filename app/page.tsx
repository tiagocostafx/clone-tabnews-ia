import { Suspense } from "react";
import { ConfettiBurst } from "./ConfettiBurst";

export const dynamic = "force-dynamic";

const TABNEWS_API_URL =
  "https://www.tabnews.com.br/api/v1/contents?page=1&per_page=1&strategy=new";

const numberFormatter = new Intl.NumberFormat("pt-BR");

async function getPublishedContentsCount(): Promise<number | null> {
  try {
    const response = await fetch(TABNEWS_API_URL, {
      cache: "no-store",
      signal: AbortSignal.timeout(5000),
      headers: {
        Accept: "application/json",
      },
    });

    if (!response.ok) {
      return null;
    }

    const totalRowsHeader = response.headers.get("x-pagination-total-rows");
    if (!totalRowsHeader) {
      return null;
    }

    const total = Number.parseInt(totalRowsHeader, 10);
    return Number.isNaN(total) ? null : total;
  } catch {
    return null;
  }
}

async function PublishedContentsCount() {
  const publishedCount = await getPublishedContentsCount();

  if (publishedCount === null) {
    return (
      <strong className="stats-value stats-fallback">
        Indisponível no momento
      </strong>
    );
  }

  return (
    <strong className="stats-value">
      {numberFormatter.format(publishedCount)}
    </strong>
  );
}

export default function HomePage() {
  return (
    <div className="page-shell">
      <ConfettiBurst />

      <header className="top-bar">
        <div className="top-bar-inner">
          <div className="brand">
            <span className="brand-mark" aria-hidden="true">
              <svg viewBox="0 0 24 24" width="20" height="20" fill="none">
                <rect
                  x="3"
                  y="3"
                  width="18"
                  height="18"
                  rx="4"
                  stroke="currentColor"
                  strokeWidth="2"
                />
                <path
                  d="M7.5 9h9M7.5 13h6M7.5 17h4"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>
            </span>
            <span className="brand-name">TabNews</span>
            <span className="brand-tag">Clone com IA</span>
          </div>
          <span className="status-pill">Em Construção</span>
        </div>
      </header>

      <main className="main-content">
        <section className="construction-card" aria-labelledby="page-title">
          <div className="badge">
            <span className="badge-dot" aria-hidden="true" />
            Em Construção
          </div>

          <h1 id="page-title" className="headline">
            Reconstruindo o TabNews
          </h1>

          <p className="description">
            Estamos nesse exato momento reconstruindo o TabNews, um lugar na
            internet para quem trabalha com tecnologia e precisa consumir
            conteúdos com valor concreto.
          </p>

          <div className="stats-box" aria-live="polite">
            <span className="stats-label">
              Conteúdos publicados no TabNews oficial
            </span>
            <Suspense
              fallback={
                <strong
                  className="stats-value stats-loading"
                  aria-label="Carregando quantidade de conteúdos"
                >
                  —
                </strong>
              }
            >
              <PublishedContentsCount />
            </Suspense>
            <span className="stats-note">
              Consultado em tempo real na API pública a cada acesso
            </span>
          </div>

          <div className="actions">
            <a
              href="https://www.tabnews.com.br"
              target="_blank"
              rel="noopener noreferrer"
              className="official-link"
            >
              Acessar o TabNews oficial
              <span aria-hidden="true">↗</span>
            </a>
          </div>
        </section>
      </main>

      <footer className="footer">
        <p>Projeto clone-tabnews-ia &middot; Construído com Next.js e IA</p>
      </footer>
    </div>
  );
}
