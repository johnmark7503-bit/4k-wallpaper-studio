import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Icon } from "../_components/icons";
import { PageHero, PageShell } from "../_components/page-shell";
import { getCategoriesData, getWallpapersData } from "../_data/cms-data";

export const metadata: Metadata = {
  title: "4K Wallpaper Categories | Live, AMOLED & More",
  description: "Explore original 4K wallpapers, animated live wallpapers, AMOLED designs, abstract art, space and architecture collections.",
};

export default async function CategoriesPage() {
  const [cmsCategories, wallpapers] = await Promise.all([getCategoriesData(), getWallpapersData()]);
  const animeCategory = {
    slug: "anime-dark-heroes",
    name: "Anime Dark Heroes",
    description: "Original anime-inspired warriors, mages and cinematic dark heroes — no copyrighted characters.",
    cover: "/wallpapers/liquid-titanium.webp",
  };
  const liveWallpaperCategory = {
    slug: "live-wallpaper",
    name: "Live Wallpapers",
    description: "Immersive, motion-inspired mobile backgrounds with glowing atmospheres and cinematic scenes.",
    cover: "/wallpapers/violet-orbit.webp",
  };
  const categories = [
    ...cmsCategories.filter((category) => category.slug !== animeCategory.slug && category.slug !== liveWallpaperCategory.slug),
    animeCategory,
    liveWallpaperCategory,
  ];

  return (
    <PageShell>
      <PageHero eyebrow="Browse by atmosphere" title="Wallpaper categories" description="Every category is built from original artwork, with real 4K downloads and no copyrighted characters." />
      <section className="contentShell categoryIndexGrid">
        {categories.map((category) => {
          const count = wallpapers.filter(
            (wallpaper) =>
              wallpaper.categorySlug === category.slug ||
              (category.slug === "live-wallpaper" &&
                wallpaper.tags.some((tag) => tag.toLowerCase().includes("live wallpaper"))),
          ).length + (category.slug === "live-wallpaper" ? 1 : 0);
          return (
            <article className="categoryIndexCard" key={category.slug}>
              <Link href={`/categories/${category.slug}`}>
                <Image src={category.cover} alt={`${category.name} 4K wallpapers`} fill unoptimized sizes="(max-width: 760px) 100vw, 50vw" />
                <span className="categoryShade" aria-hidden="true" />
                <div><span>{count} {count === 1 ? "wallpaper" : "wallpapers"}</span><h2>{category.name}</h2><p>{category.description}</p></div>
                <span className="categoryArrow" aria-hidden="true"><Icon name="arrow" size={20} /></span>
              </Link>
            </article>
          );
        })}
      </section>
    </PageShell>
  );
}
