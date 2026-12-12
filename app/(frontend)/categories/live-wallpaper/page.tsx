import type { Metadata } from "next";
import Link from "next/link";
import { PageHero, PageShell } from "../../_components/page-shell";
import { WallpaperCard } from "../../_components/wallpaper-card";
import { getWallpapersData } from "../../_data/cms-data";

export const metadata: Metadata = {
  title: "Live Wallpapers for Mobile | 4K Wallpaper Studio",
  description:
    "Explore live wallpaper-inspired 4K backgrounds for your phone, including animated-look AMOLED scenes, glowing motion effects and cinematic loops.",
  alternates: { canonical: "/categories/live-wallpaper" },
  openGraph: {
    title: "Live Wallpapers | 4K Wallpaper Studio",
    description: "Discover immersive live wallpaper-inspired backgrounds for mobile screens.",
    type: "website",
  },
};

export default async function LiveWallpaperPage() {
  const wallpapers = await getWallpapersData();
  const results = wallpapers.filter(
    (wallpaper) =>
      wallpaper.categorySlug === "live-wallpaper" ||
      wallpaper.tags.some((tag) => tag.toLowerCase().includes("live wallpaper")),
  );

  return (
    <PageShell>
      <PageHero
        eyebrow="Motion-inspired mobile collection"
        title="Live Wallpapers"
        description="Explore immersive, motion-inspired wallpapers with glowing atmospheres, fluid gradients and cinematic scenes made for modern phone screens."
      />
      <section className="contentShell searchContent">
        <div className="resultSummary">
          <p>{results.length} wallpapers</p>
          <span>Mobile-first · Live wallpaper-inspired artwork</span>
        </div>
        {results.length > 0 ? (
          <div className="wallpaperGrid">
            {results.map((wallpaper, index) => (
              <WallpaperCard wallpaper={wallpaper} priority={index < 2} key={wallpaper.slug} />
            ))}
          </div>
        ) : (
          <div style={{ padding: "32px 0 12px", maxWidth: 760 }}>
            <h2 style={{ marginBottom: 12 }}>The collection is coming soon</h2>
            <p style={{ opacity: 0.78, lineHeight: 1.7 }}>
              Live wallpaper-inspired designs will appear here when published in Studio.
              This category currently displays published wallpapers tagged for this collection.
            </p>
            <Link href="/explore" style={{ display: "inline-block", marginTop: 18, textDecoration: "underline" }}>
              Explore all wallpapers
            </Link>
          </div>
        )}
      </section>
    </PageShell>
  );
}
