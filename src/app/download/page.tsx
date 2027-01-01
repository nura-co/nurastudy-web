import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import CursorTrail from "../_components/cursorTrail";
import PlatformCards from "./platformCards";
import { formatSize, getLatestRelease } from "./release";

export const metadata: Metadata = {
  title: "Download NuraStudy",
  description: "Get NuraStudy for Linux, Windows, or Android.",
};

export default async function DownloadPage() {
  const release = await getLatestRelease();
  const otherAssets = release.assets.filter(
    (asset) =>
      !asset.name.endsWith(".AppImage") &&
      !asset.name.endsWith("-setup.exe") &&
      !asset.name.endsWith(".sig"),
  );

  const date = new Date(release.publishedAt);
  const published = Number.isNaN(date.getTime())
    ? ""
    : date.toLocaleDateString("en-US", {
        year: "numeric",
        month: "short",
        day: "numeric",
      });

  return (
    <main className="relative min-h-screen w-full overflow-hidden bg-[#f4f4f4] text-[#1c1c1c]">
      <div className="moving-grid -z-10 absolute inset-0 h-full w-full bg-[#f4f4f4] bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]" />
      <CursorTrail />

      <header className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-7 md:px-10">
        <Link href="/" className="hover flex items-center gap-3">
          <Image src="/logo.svg" alt="NuraStudy" width={44} height={44} />
          <span className="text-xl font-bold tracking-tight md:text-2xl">
            NuraStudy
          </span>
        </Link>
        <Link
          href="/"
          className="hover text-sm font-semibold tracking-wide uppercase transition hover:opacity-60"
        >
          ← Back
        </Link>
      </header>

      <section className="mx-auto w-full max-w-6xl px-6 pb-16 pt-10 md:px-10 md:pb-24 md:pt-16">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-3 rounded-full border border-black/15 bg-white/70 px-4 py-1.5 text-xs font-bold tracking-[0.16em] uppercase">
            <span>Latest release</span>
            <span className="text-black/35">/</span>
            <span>v{release.version}</span>
          </div>

          <h1 className="mt-7 text-4xl font-bold leading-[1.05] tracking-tight sm:text-5xl md:text-8xl">
            Download the app
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed sm:text-xl md:text-3xl">
            Studies, done right — on your desktop and in your pocket. Pick your
            platform below.
          </p>
          {published && (
            <p className="mt-5 text-sm font-semibold tracking-wide text-black/45 uppercase">
              Released {published} · Built for x86_64
            </p>
          )}
        </div>
      </section>

      <section className="bg-[#1c1c1c] px-6 py-16 text-[#f4f4f4] md:px-10 md:py-24">
        <div className="mx-auto w-full max-w-6xl">
          <p className="text-xs font-semibold tracking-[0.2em] text-white/40 uppercase">
            Desktop
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight md:text-5xl">
            Linux &amp; Windows
          </h2>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/55 md:text-lg">
            Direct downloads from the latest GitHub release. SHA-256 checksums
            and GPG signatures are included so you can verify your file.
          </p>

          <div className="mt-10">
            <PlatformCards assets={release.assets} version={release.version} />
          </div>
        </div>
      </section>

      <section className="px-6 py-16 md:px-10 md:py-24">
        <div className="mx-auto w-full max-w-6xl">
          <p className="text-xs font-semibold tracking-[0.2em] text-black/45 uppercase">
            Mobile
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight md:text-5xl">
            Android
          </h2>

          <div className="mt-10 flex flex-col items-start justify-between gap-8 rounded-xl border border-black/15 bg-white/80 p-6 shadow-xl sm:p-8 md:flex-row md:items-center md:p-12">
            <div className="flex flex-col items-start gap-5 sm:flex-row sm:items-center sm:gap-6">
              <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-xl bg-[#1c1c1c] text-3xl text-white sm:h-20 sm:w-20 sm:text-4xl">
                ◈
              </div>
              <div>
                <h3 className="text-2xl font-bold tracking-tight md:text-3xl">
                  NuraStudy on Google Play
                </h3>
                <p className="mt-2 max-w-lg text-base text-black/60 md:text-lg">
                  Study plans, smart reminders, and progress tracking wherever
                  you go.
                </p>
              </div>
            </div>

            <a
              href="https://play.google.com/store/apps/details?id=com.nura.nurastudy"
              target="_blank"
              rel="noopener noreferrer"
              className="hover inline-flex w-full shrink-0 items-center justify-center gap-2 rounded-lg bg-[#1c1c1c] px-7 py-4 text-base font-bold text-[#f4f4f4] transition hover:bg-black sm:w-auto sm:text-lg"
            >
              <span>↓</span> Get it on Google Play
            </a>
          </div>

          {otherAssets.length > 0 && (
            <details className="mt-10 rounded-xl border border-black/15 bg-white/60">
              <summary className="hover cursor-pointer px-6 py-4 text-sm font-bold tracking-wide uppercase transition hover:bg-black/[0.03]">
                All release files ({otherAssets.length})
              </summary>
              <ul className="divide-y divide-black/10 border-t border-black/10">
                {otherAssets.map((asset) => (
                  <li
                    key={asset.name}
                    className="flex flex-wrap items-center justify-between gap-3 px-6 py-4 text-sm"
                  >
                    <a
                      href={asset.browser_download_url}
                      className="hover font-semibold underline underline-offset-4"
                    >
                      {asset.name}
                    </a>
                    <span className="text-black/50">{formatSize(asset.size)}</span>
                  </li>
                ))}
              </ul>
            </details>
          )}

          <div className="mt-8 text-sm text-black/50">
            View the full release on{" "}
            <a
              href={release.releaseUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover font-semibold text-[#1c1c1c] underline underline-offset-4"
            >
              GitHub
            </a>
            .
          </div>
        </div>
      </section>

      <footer className="bg-black px-6 py-16 text-white md:px-10 md:py-20">
        <div className="mx-auto max-w-5xl text-center">
          <div className="text-2xl font-bold md:text-4xl">
            <strong>Contact us</strong>
          </div>
          <p className="mt-4 text-xl text-white/70">ormomenm@gmail.com</p>
        </div>
      </footer>
    </main>
  );
}
