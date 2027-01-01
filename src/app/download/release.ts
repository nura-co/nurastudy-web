export type ReleaseAsset = {
  name: string;
  size: number;
  digest: string | null;
  browser_download_url: string;
};

export type ReleaseInfo = {
  version: string;
  publishedAt: string;
  releaseUrl: string;
  assets: ReleaseAsset[];
};

const FALLBACK: ReleaseInfo = {
  version: "3.0.2",
  publishedAt: "2027-01-01T21:22:29Z",
  releaseUrl: "https://github.com/nura-co/nurastudy-web/releases/tag/v3.0.2",
  assets: [
    {
      name: "latest.json",
      size: 1335,
      digest:
        "sha256:bfdb93bd0f3ee344a5efd543c0e288f24db8f42483cadbac3da82f0cad69dbc5",
      browser_download_url:
        "https://github.com/nura-co/nurastudy-web/releases/download/v3.0.2/latest.json",
    },
    {
      name: "nurastudy_3.0.2_amd64.AppImage",
      size: 89930232,
      digest:
        "sha256:567724a74f8d9414a81554a03b25f1f4f7ada3c934a1aea9115f2325999e3293",
      browser_download_url:
        "https://github.com/nura-co/nurastudy-web/releases/download/v3.0.2/nurastudy_3.0.2_amd64.AppImage",
    },
    {
      name: "nurastudy_3.0.2_amd64.AppImage.sig",
      size: 440,
      digest:
        "sha256:fa2f7c308ca18b973d133488a5cc4da552706eee571b970c275dfcd4c804fa87",
      browser_download_url:
        "https://github.com/nura-co/nurastudy-web/releases/download/v3.0.2/nurastudy_3.0.2_amd64.AppImage.sig",
    },
    {
      name: "nurastudy_3.0.2_x64-setup.exe",
      size: 9155485,
      digest:
        "sha256:96e8f524c5633dc859330102953046a5d4fe92b175328611be56d48afe813919",
      browser_download_url:
        "https://github.com/nura-co/nurastudy-web/releases/download/v3.0.2/nurastudy_3.0.2_x64-setup.exe",
    },
    {
      name: "nurastudy_3.0.2_x64-setup.exe.sig",
      size: 440,
      digest:
        "sha256:5a54f3054a75b98fb8fc80afef7276cf527b933e93a6b1e47b6b63b12176a6b1",
      browser_download_url:
        "https://github.com/nura-co/nurastudy-web/releases/download/v3.0.2/nurastudy_3.0.2_x64-setup.exe.sig",
    },
  ],
};

type GitHubRelease = {
  tag_name: string;
  published_at: string;
  html_url: string;
  assets: ReleaseAsset[];
};

export async function getLatestRelease(): Promise<ReleaseInfo> {
  try {
    const res = await fetch(
      "https://api.github.com/repos/nura-co/nurastudy-web/releases/latest",
      {
        headers: {
          Accept: "application/vnd.github+json",
          "User-Agent": "nurastudy-web",
        },
        next: { revalidate: 300 },
      },
    );

    if (!res.ok) return FALLBACK;

    const data = (await res.json()) as GitHubRelease;
    if (!data.assets?.length) return FALLBACK;

    return {
      version: data.tag_name.replace(/^v/, ""),
      publishedAt: data.published_at,
      releaseUrl: data.html_url,
      assets: data.assets,
    };
  } catch {
    return FALLBACK;
  }
}

export function formatSize(bytes: number): string {
  if (bytes >= 1024 * 1024) {
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  }
  if (bytes >= 1024) {
    return `${(bytes / 1024).toFixed(1)} KB`;
  }
  return `${bytes} B`;
}

export function checksumOf(asset: ReleaseAsset | undefined): string {
  return asset?.digest?.replace(/^sha256:/, "") ?? "";
}

export function findAsset(
  assets: ReleaseAsset[],
  predicate: (name: string) => boolean,
): ReleaseAsset | undefined {
  return assets.find((asset) => predicate(asset.name));
}
