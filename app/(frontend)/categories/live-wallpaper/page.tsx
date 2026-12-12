import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Icon } from "../../_components/icons";
import { PageShell } from "../../_components/page-shell";
import { WallpaperCard } from "../../_components/wallpaper-card";
import { getWallpapersData } from "../../_data/cms-data";

export const metadata: Metadata = {
  title: "Live Wallpapers for Mobile | 4K Wallpaper Studio",
  description:
    "Discover immersive live wallpaper-inspired backgrounds, cinematic motion aesthetics and AMOLED-ready designs for your phone.",
  alternates: { canonical: "/categories/live-wallpaper" },
  openGraph: {
    title: "Live Wallpapers | 4K Wallpaper Studio",
    description: "A curated collection of cinematic, motion-inspired wallpapers for modern screens.",
    type: "website",
  },
};

const features = [
  { number: "01", title: "Cinematic atmosphere", text: "Deep colour, luminous detail and carefully composed scenes." },
  { number: "02", title: "Made for mobile", text: "Portrait-friendly artwork designed to feel at home on your lock screen." },
  { number: "03", title: "Original designs", text: "Distinctive visual concepts created for the 4K Wallpaper Studio collection." },
];

export default async function LiveWallpaperPage() {
  const wallpapers = await getWallpapersData();
  const results = wallpapers.filter(
    (wallpaper) =>
      wallpaper.categorySlug === "live-wallpaper" ||
      wallpaper.tags.some((tag) => tag.toLowerCase().includes("live wallpaper")),
  );

  return (
    <PageShell>
      <section className="liveHero">
        <div className="liveHeroCopy">
          <p className="eyebrow"><span className="eyebrowDot" /> THE MOTION SERIES · 4K WALLPAPER STUDIO</p>
          <h1>Bring your screen <span>to life.</span></h1>
          <p className="liveLead">
            A more immersive take on phone wallpapers. Explore atmospheric scenes,
            luminous colour and motion-inspired artwork curated for a beautifully personal screen.
          </p>
          <div className="liveHeroActions">
            <a className="primaryButton" href="#live-collection">Explore the collection <Icon name="arrow" size={18} /></a>
            <Link className="secondaryButton" href="/explore">Browse all wallpapers</Link>
          </div>
          <div className="liveHeroNote"><span className="livePulse" /> NEW VISUAL COLLECTION <span>·</span> MOBILE FIRST</div>
        </div>
        <div className="liveHeroVisual">
          <div className="liveVisualGlow" />
          <div className="livePhoneFrame">
            <Image src="/wallpapers/violet-orbit.webp" alt="Violet ringed planet above a still lake in a cinematic night sky" fill priority unoptimized sizes="(max-width: 760px) 70vw, 360px" />
            <div className="livePhoneOverlay"><span>10:08</span><small>FRIDAY, 12 DECEMBER</small></div>
          </div>
          <div className="liveFloatingLabel"><span className="livePulse" /> IMMERSIVE VISUALS</div>
          <div className="liveVisualCaption">01 / THE COSMIC EDITION</div>
        </div>
      </section>

      <section className="liveTicker" aria-label="Collection highlights">
        <span>ATMOSPHERIC ARTWORK</span><i>✳</i><span>PORTRAIT-FIRST DESIGN</span><i>✳</i><span>MADE TO STAND OUT</span><i>✳</i><span>4K WALLPAPER STUDIO</span>
      </section>

      <section className="liveIntro contentShell">
        <div><p className="eyebrow">A DIFFERENT KIND OF WALLPAPER</p><h2>More mood.<br /><span>More depth.</span></h2></div>
        <p>Give your display a signature look with carefully selected visual worlds. From soft flowing colour to dramatic cosmic scenes, this collection is all about atmosphere, depth and detail.</p>
      </section>

      <section className="liveFeatures contentShell">
        {features.map((feature) => (
          <article className="liveFeature" key={feature.number}>
            <span>{feature.number}</span><h3>{feature.title}</h3><p>{feature.text}</p>
          </article>
        ))}
      </section>

      <section className="liveCollection contentShell" id="live-collection">
        <div className="liveSectionHeading">
          <div><p className="eyebrow">CURATED FOR YOUR DISPLAY</p><h2>The live <span>wallpaper edit.</span></h2></div>
          <span className="liveCount">{results.length.toString().padStart(2, "0")} DESIGNS</span>
        </div>
        {results.length > 0 ? (
          <div className="wallpaperGrid">
            {results.map((wallpaper, index) => (
              <WallpaperCard wallpaper={wallpaper} priority={index < 2} key={wallpaper.slug} />
            ))}
          </div>
        ) : (
          <div className="liveEmpty">
            <div className="liveEmptyMark"><Icon name="sparkles" size={26} /></div>
            <div><p className="eyebrow">THE FIRST DROP IS IN THE WORKS</p><h3>Something beautiful is on its way.</h3><p>We’re preparing the first dedicated designs for this collection. New wallpapers will appear here as soon as they are published in Studio.</p></div>
            <Link className="secondaryButton" href="/explore">Discover available wallpapers <Icon name="arrow" size={17} /></Link>
          </div>
        )}
      </section>

      <section className="liveClosing contentShell">
        <div><p className="eyebrow">FIND YOUR NEXT SCREEN</p><h2>Your display.<br /><span>Your atmosphere.</span></h2></div>
        <Link className="primaryButton" href="/categories">Explore all categories <Icon name="arrow" size={18} /></Link>
      </section>
    </PageShell>
  );
}
