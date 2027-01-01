"use client";

import type { ReleaseAsset } from "./release";
import { checksumOf, findAsset, formatSize } from "./release";
import { CopyChecksum, usePlatform } from "./downloadActions";

type Props = {
  assets: ReleaseAsset[];
  version: string;
};

function LinuxIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-8 w-8" fill="currentColor" aria-hidden>
      <path d="M12 2c-2.3 0-3.5 2-3.5 4.2 0 1.3.4 2.2-.6 3.6C6.4 11.6 5 13.8 5 16.3c0 1.5.7 2.7 1.8 3.2-.3.8-.3 1.6.2 2.1.6.6 1.8.6 3 .3 1.2.4 2.7.5 4 0 1.2.3 2.4.3 3 0 .5-.5.5-1.3.2-2.1 1.1-.5 1.8-1.7 1.8-3.2 0-2.5-1.4-4.7-2.9-6.5-1-1.4-.6-2.3-.6-3.6C15.5 4 14.3 2 12 2Zm-1.8 4.5a.9.9 0 1 1 0 1.8.9.9 0 0 1 0-1.8Zm3.6 0a.9.9 0 1 1 0 1.8.9.9 0 0 1 0-1.8ZM12 10.5c1.2 0 2.2 1.1 2.2 2.4 0 .8-.5 1.4-1.2 1.4h-2c-.7 0-1.2-.6-1.2-1.4 0-1.3 1-2.4 2.2-2.4Z" />
    </svg>
  );
}

function WindowsIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-8 w-8" fill="currentColor" aria-hidden>
      <path d="M3 5.4 10.3 4.4v7.1H3V5.4Zm8.6-1.2L21 2.8v8.7h-9.4V4.2ZM3 12.5h7.3v7.1L3 18.6v-6.1Zm8.6 0H21v8.7l-9.4-1.4v-7.3Z" />
    </svg>
  );
}

function PlatformCard({
  title,
  subtitle,
  icon,
  asset,
  signature,
  recommended,
}: {
  title: string;
  subtitle: string;
  icon: React.ReactNode;
  asset: ReleaseAsset | undefined;
  signature: ReleaseAsset | undefined;
  recommended: boolean;
}) {
  const checksum = checksumOf(asset);

  return (
    <div
      className={`relative flex min-w-0 flex-col justify-between rounded-xl border p-5 sm:p-7 md:p-9 transition ${
        recommended
          ? "border-white/40 bg-[#f4f4f4] text-[#1c1c1c]"
          : "border-white/15 bg-white/[0.04] text-[#f4f4f4]"
      }`}
    >
      {recommended && (
        <span className="absolute -top-3 right-6 rounded-full bg-[#1c1c1c] px-3 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-white">
          Your device
        </span>
      )}

      <div>
        <div className="flex items-center justify-between">
          <div
            className={`flex h-14 w-14 items-center justify-center rounded-xl ${
              recommended ? "bg-[#1c1c1c] text-[#f4f4f4]" : "bg-white/10 text-white"
            }`}
          >
            {icon}
          </div>
          <span
            className={`text-sm font-semibold ${
              recommended ? "text-black/50" : "text-white/45"
            }`}
          >
            {asset ? formatSize(asset.size) : "Unavailable"}
          </span>
        </div>

        <h3 className="mt-6 text-2xl font-bold tracking-tight sm:text-3xl md:text-4xl">
          {title}
        </h3>
        <p
          className={`mt-2 text-base ${
            recommended ? "text-black/60" : "text-white/55"
          }`}
        >
          {subtitle}
        </p>

        {asset && (
          <div className="mt-6">
            <div
              className={`text-[11px] font-semibold uppercase tracking-[0.16em] ${
                recommended ? "text-black/45" : "text-white/40"
              }`}
            >
              SHA-256
            </div>
            <div className="mt-2 flex items-center gap-3">
              <code
                className={`min-w-0 flex-1 truncate rounded-lg border px-3 py-2 text-xs ${
                  recommended
                    ? "border-black/10 bg-black/[0.04] text-black/70"
                    : "border-white/10 bg-white/[0.04] text-white/65"
                }`}
                title={checksum}
              >
                {checksum}
              </code>
              <CopyChecksum value={checksum} />
            </div>
          </div>
        )}
      </div>

      <div className="mt-8 flex flex-wrap items-center gap-4">
        {asset ? (
          <a
            href={asset.browser_download_url}
            className={`hover inline-flex items-center gap-2 rounded-lg px-6 py-3 text-base font-bold transition ${
              recommended
                ? "bg-[#1c1c1c] text-white hover:bg-black"
                : "bg-white text-[#1c1c1c] hover:bg-gray-200"
            }`}
          >
            <span>↓</span> Download {asset.name.endsWith(".AppImage") ? "AppImage" : "Installer"}
          </a>
        ) : (
          <span className="text-sm opacity-60">Not available in this release</span>
        )}
        {signature && (
          <a
            href={signature.browser_download_url}
            className={`hover text-sm underline underline-offset-4 transition ${
              recommended
                ? "text-black/55 hover:text-black"
                : "text-white/50 hover:text-white"
            }`}
          >
            Signature (.sig)
          </a>
        )}
      </div>
    </div>
  );
}

export default function PlatformCards({ assets, version }: Props) {
  const platform = usePlatform();

  const linux = findAsset(assets, (name) => name.endsWith(".AppImage"));
  const linuxSig = findAsset(assets, (name) => name.endsWith(".AppImage.sig"));
  const windows = findAsset(assets, (name) => name.endsWith("-setup.exe"));
  const windowsSig = findAsset(assets, (name) => name.endsWith("-setup.exe.sig"));

  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
      <PlatformCard
        title="Linux"
        subtitle={`NuraStudy ${version} · x86_64 AppImage`}
        icon={<LinuxIcon />}
        asset={linux}
        signature={linuxSig}
        recommended={platform === "linux"}
      />
      <PlatformCard
        title="Windows"
        subtitle={`NuraStudy ${version} · 64-bit installer`}
        icon={<WindowsIcon />}
        asset={windows}
        signature={windowsSig}
        recommended={platform === "windows"}
      />
    </div>
  );
}
