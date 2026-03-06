import { useActor } from "@/hooks/useActor";
import { useQuery } from "@tanstack/react-query";
import {
  Facebook,
  Flame,
  Heart,
  Instagram,
  Menu,
  Music,
  Play,
  X,
  Youtube,
} from "lucide-react";
import { useCallback, useEffect, useState } from "react";
import { Category, type Song } from "./backend.d";

// ─── Types ──────────────────────────────────────────────────────────────────
type FilterCategory = "all" | "marathi" | "devotional" | "edit";

// ─── Sample Data ─────────────────────────────────────────────────────────────
const SAMPLE_SONGS: Song[] = [
  {
    title: "Gunvant Baba - Guna Ka Dham Nirala Hai",
    youtubeId: "pwyV1o26ad4",
    category: Category.devotional,
  },
  {
    title: "Devo Ke Vo Dev Hai - DJ Song",
    youtubeId: "-TN3k-uJxf0",
    category: Category.devotional,
  },
  {
    title: "Chalti Hai Guna Ki Hukumat",
    youtubeId: "MKhyoz6NBiU",
    category: Category.devotional,
  },
  {
    title: "Lakhanwadi Chya Data Song",
    youtubeId: "-MnDUeAR3Z8",
    category: Category.devotional,
  },
  {
    title: "Gunvant Baba Ahe Ek No Song",
    youtubeId: "rnd6BeySjss",
    category: Category.devotional,
  },
  {
    title: "Chatrapati Shivaji Maharaj Nonstop",
    youtubeId: "UAuNxt27e-w",
    category: Category.marathi,
  },
  {
    title: "Jamla Jatha Lakhanwadi Song",
    youtubeId: "p8FJCfHofbI",
    category: Category.edit,
  },
  {
    title: "VS Style DJ Mix Edit",
    youtubeId: "fj2AvCx1-pc",
    category: Category.edit,
  },
];

const SAMPLE_DEVOTIONAL: Song[] = SAMPLE_SONGS.filter(
  (s) => s.category === Category.devotional,
);

// ─── Gallery images ───────────────────────────────────────────────────────────
const GALLERY_IMAGES = [
  {
    src: "/assets/generated/gallery-headphones.dim_600x600.jpg",
    alt: "Premium Headphones Art",
  },
  {
    src: "/assets/generated/gallery-devotional.dim_600x600.jpg",
    alt: "Devotional Temple Art",
  },
  {
    src: "/assets/generated/gallery-microphone.dim_600x600.jpg",
    alt: "Studio Microphone",
  },
  {
    src: "/assets/generated/gallery-marathi-music.dim_600x600.jpg",
    alt: "Marathi Music Instruments",
  },
  {
    src: "/assets/generated/gallery-equalizer.dim_600x600.jpg",
    alt: "Music Equalizer",
  },
  {
    src: "/assets/generated/gallery-vinyl.dim_600x600.jpg",
    alt: "Vinyl Record Art",
  },
  {
    src: "/assets/generated/gallery-gunvant-baba.dim_600x600.jpg",
    alt: "Gunvant Baba Devotional",
  },
  {
    src: "/assets/generated/gallery-music-notes.dim_600x600.jpg",
    alt: "Musical Notes Art",
  },
  {
    src: "/assets/generated/gallery-studio.dim_600x600.jpg",
    alt: "Music Production Studio",
  },
];

// ─── Hooks ───────────────────────────────────────────────────────────────────
function useScrolled(threshold = 60) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > threshold);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [threshold]);
  return scrolled;
}

function useAllSongs() {
  const { actor, isFetching } = useActor();
  return useQuery<Song[]>({
    queryKey: ["allSongs"],
    queryFn: async () => {
      if (!actor) return SAMPLE_SONGS;
      try {
        const songs = await actor.getAllSongs();
        return songs.length > 0 ? songs : SAMPLE_SONGS;
      } catch {
        return SAMPLE_SONGS;
      }
    },
    enabled: !isFetching,
    placeholderData: SAMPLE_SONGS,
  });
}

function useDevotionalSongs() {
  const { actor, isFetching } = useActor();
  return useQuery<Song[]>({
    queryKey: ["devotionalSongs"],
    queryFn: async () => {
      if (!actor) return SAMPLE_DEVOTIONAL;
      try {
        const songs = await actor.getSongsByCategory("devotional");
        return songs.length > 0 ? songs : SAMPLE_DEVOTIONAL;
      } catch {
        return SAMPLE_DEVOTIONAL;
      }
    },
    enabled: !isFetching,
    placeholderData: SAMPLE_DEVOTIONAL,
  });
}

// ─── Sub-components ───────────────────────────────────────────────────────────

const EQ_BAR_KEYS = ["eq1", "eq2", "eq3", "eq4", "eq5", "eq6", "eq7"];

function Equalizer() {
  return (
    <div className="equalizer-container" aria-hidden="true">
      {EQ_BAR_KEYS.map((k) => (
        <div key={k} className="eq-bar" />
      ))}
    </div>
  );
}

interface ParticlesProps {
  count?: number;
}

// Pre-generate stable particle data (deterministic, not random at runtime)
const PARTICLE_DATA = Array.from({ length: 35 }, (_, i) => ({
  id: `p${i}`,
  size: ((i * 7) % 4) + 1,
  left: (i * 2.94) % 100,
  duration: ((i * 3) % 15) + 10,
  delay: (i * 1.7) % 15,
}));

function Particles({ count = 30 }: ParticlesProps) {
  const particles = PARTICLE_DATA.slice(0, count);

  return (
    <div className="particles-container" aria-hidden="true">
      {particles.map((p) => (
        <div
          key={p.id}
          className="particle"
          style={{
            width: p.size,
            height: p.size,
            left: `${p.left}%`,
            animationDuration: `${p.duration}s`,
            animationDelay: `${p.delay}s`,
          }}
        />
      ))}
    </div>
  );
}

const BEAM_DATA = [
  {
    id: "beam1",
    left: "15%",
    height: "55vh",
    duration: "4s",
    delay: "0s",
    rotate: "-8deg",
  },
  {
    id: "beam2",
    left: "30%",
    height: "70vh",
    duration: "5.5s",
    delay: "1s",
    rotate: "-3deg",
  },
  {
    id: "beam3",
    left: "50%",
    height: "80vh",
    duration: "4.5s",
    delay: "0.5s",
    rotate: "0deg",
  },
  {
    id: "beam4",
    left: "70%",
    height: "65vh",
    duration: "6s",
    delay: "1.5s",
    rotate: "4deg",
  },
  {
    id: "beam5",
    left: "85%",
    height: "50vh",
    duration: "4s",
    delay: "0.8s",
    rotate: "8deg",
  },
];

function LightBeams() {
  return (
    <div className="light-beams" aria-hidden="true">
      {BEAM_DATA.map((b) => (
        <div
          key={b.id}
          className="light-beam"
          style={{
            left: b.left,
            height: b.height,
            animationDuration: b.duration,
            animationDelay: b.delay,
            transform: `rotate(${b.rotate})`,
            width: "3px",
          }}
        />
      ))}
    </div>
  );
}

function CategoryBadge({ category }: { category: Category }) {
  const labels: Record<Category, string> = {
    [Category.marathi]: "Marathi",
    [Category.devotional]: "Devotional",
    [Category.edit]: "Edit",
  };
  const classMap: Record<Category, string> = {
    [Category.marathi]: "badge-marathi",
    [Category.devotional]: "badge-devotional",
    [Category.edit]: "badge-edit",
  };
  return (
    <span
      className={`inline-block text-xs font-semibold px-2 py-0.5 rounded-full ${classMap[category]}`}
      style={{ fontFamily: "Sora, sans-serif", letterSpacing: "0.05em" }}
    >
      {labels[category]}
    </span>
  );
}

interface SongCardProps {
  song: Song;
  index: number;
  onClick: (song: Song) => void;
}

function SongCard({ song, index, onClick }: SongCardProps) {
  const ocid = `songs.item.${index}`;
  return (
    <button
      type="button"
      className="song-card w-full text-left"
      onClick={() => onClick(song)}
      data-ocid={ocid}
      aria-label={`Play ${song.title}`}
    >
      <div className="song-card-thumb">
        <img
          src={`https://img.youtube.com/vi/${song.youtubeId}/maxresdefault.jpg`}
          alt={song.title}
          loading="lazy"
          onError={(e) => {
            (e.target as HTMLImageElement).src =
              `https://img.youtube.com/vi/${song.youtubeId}/hqdefault.jpg`;
          }}
        />
        <div className="song-card-overlay">
          <div className="play-btn-icon">
            <Play
              fill="#0a0a0a"
              color="#0a0a0a"
              size={22}
              style={{ marginLeft: 3 }}
            />
          </div>
        </div>
      </div>
      <div className="p-4">
        <CategoryBadge category={song.category} />
        <p
          className="mt-2 leading-snug"
          style={{
            color: "oklch(0.88 0.03 88)",
            fontFamily: "Sora, sans-serif",
            fontSize: "0.95rem",
            fontWeight: 600,
          }}
        >
          {song.title}
        </p>
      </div>
    </button>
  );
}

function SongCardSkeleton() {
  return (
    <div className="song-card" style={{ cursor: "default" }}>
      <div
        className="skeleton"
        style={{ aspectRatio: "16/9", width: "100%" }}
      />
      <div className="p-3 flex flex-col gap-2">
        <div
          className="skeleton"
          style={{ height: 20, width: "30%", borderRadius: 12 }}
        />
        <div className="skeleton" style={{ height: 16, width: "90%" }} />
      </div>
    </div>
  );
}

interface VideoModalProps {
  song: Song | null;
  onClose: () => void;
}

function VideoModal({ song, onClose }: VideoModalProps) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [onClose]);

  if (!song) return null;

  return (
    <dialog
      className="video-modal-overlay"
      onClick={(e) => e.target === e.currentTarget && onClose()}
      onKeyDown={(e) => e.key === "Escape" && onClose()}
      data-ocid="songs.video.modal"
      aria-label={`Playing: ${song.title}`}
      open
    >
      <div className="video-modal-inner">
        <button
          type="button"
          className="video-modal-close"
          onClick={onClose}
          aria-label="Close video"
          data-ocid="songs.video.close_button"
        >
          <X size={18} />
        </button>
        <div className="p-4 pb-0">
          <p
            className="text-sm font-semibold mb-2 text-gold"
            style={{ fontFamily: "Fraunces, serif" }}
          >
            {song.title}
          </p>
          <CategoryBadge category={song.category} />
        </div>
        <div className="video-iframe-wrap mt-3">
          <iframe
            src={`https://www.youtube.com/embed/${song.youtubeId}?autoplay=1&rel=0`}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            title={song.title}
          />
        </div>
      </div>
    </dialog>
  );
}

// ─── Main Sections ─────────────────────────────────────────────────────────────

function HeroSection() {
  return (
    <section className="hero-section" id="home" aria-label="Hero">
      <div className="hero-bg-image" />
      <div className="hero-overlay" />
      <div className="hero-stage-bloom" aria-hidden="true" />
      <Particles count={35} />
      <LightBeams />

      <div
        className="relative z-10 text-center px-4 flex flex-col items-center"
        style={{ gap: "1.5rem" }}
      >
        {/* Eyebrow — tier 1 */}
        <p className="hero-eyebrow" aria-hidden="true">
          Marathi · Devotional · Music Edits
        </p>

        {/* Title — tier 2, maximum drama */}
        <h1 className="hero-title" aria-label="VS Style">
          VS Style
        </h1>

        {/* Subtitle — tier 3 */}
        <p
          className="hero-subtitle uppercase"
          style={{ fontFamily: "Sora, sans-serif" }}
        >
          Feel the Music with Style
        </p>

        {/* Equalizer — decorative rhythm beat */}
        <div
          className="hero-eq flex justify-center"
          style={{ marginTop: "-0.25rem" }}
        >
          <Equalizer />
        </div>

        {/* CTA — glass bordered, contrasts the gold title */}
        <div className="hero-cta" style={{ marginTop: "0.5rem" }}>
          <a
            href="https://www.youtube.com/@vsstyle-b7i"
            target="_blank"
            rel="noopener noreferrer"
            className="hero-cta-btn"
            data-ocid="hero.watch_youtube.button"
            aria-label="Watch VS Style on YouTube"
          >
            <Youtube size={18} />
            Watch on YouTube
          </a>
        </div>
      </div>

      {/* Scroll indicator */}
      <div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2"
        style={{ color: "oklch(0.5 0.04 85)" }}
        aria-hidden="true"
      >
        <span
          className="text-xs tracking-widest uppercase"
          style={{ fontFamily: "Sora, sans-serif" }}
        >
          Scroll
        </span>
        <div
          className="w-px h-8 relative overflow-hidden"
          style={{ background: "rgba(212,175,55,0.2)" }}
        >
          <div
            className="absolute top-0 w-full"
            style={{
              height: "50%",
              background:
                "linear-gradient(to bottom, transparent, var(--gold))",
              animation: "scrollDown 1.8s ease-in-out infinite",
            }}
          />
        </div>
      </div>

      <style>{`
        @keyframes scrollDown {
          0% { transform: translateY(-100%); opacity: 0; }
          50% { opacity: 1; }
          100% { transform: translateY(200%); opacity: 0; }
        }
        .text-gold { color: var(--gold); }
        .text-gold-dim { color: var(--gold-dim); }
      `}</style>
    </section>
  );
}

function AboutSection() {
  const features = [
    {
      icon: "🎵",
      title: "Marathi Songs",
      desc: "Vibrant folk tunes and modern Marathi compositions celebrating the rich cultural heritage of Maharashtra.",
    },
    {
      icon: "🙏",
      title: "Devotional Music",
      desc: "Heartfelt bhakti compositions and Gunvant Baba kirtans that bring peace and spiritual upliftment.",
    },
    {
      icon: "🎧",
      title: "Music Edits",
      desc: "Creative remixes and edits that fuse traditional melodies with modern production styles.",
    },
  ];

  return (
    <section
      id="about"
      className="py-24 px-4 md:px-8"
      style={{ background: "oklch(0.09 0.004 88)" }}
    >
      <div className="max-w-6xl mx-auto">
        <div className="gold-divider mb-16" />

        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left: Text */}
          <div>
            <span className="section-eyebrow">— Who We Are —</span>
            <h2 className="section-heading mb-6">About VS Style</h2>
            <p
              className="text-base leading-relaxed mb-8"
              style={{
                color: "oklch(0.64 0.025 88)",
                fontFamily: "Sora, sans-serif",
                lineHeight: 1.8,
              }}
            >
              <strong style={{ color: "oklch(0.88 0.1 88)", fontWeight: 600 }}>
                VS Style
              </strong>{" "}
              is a music channel dedicated to bringing you the finest Marathi
              songs, heartfelt devotional music, and creative music edits. We
              celebrate the rich cultural heritage of Maharashtra through music
              that touches your soul. From vibrant folk tunes to serene bhakti
              compositions, VS Style delivers music crafted with passion and
              style.
            </p>

            <div className="flex flex-col gap-4">
              {features.map((f) => (
                <div key={f.title} className="about-card">
                  <div className="flex items-start gap-3">
                    <span className="text-2xl leading-tight mt-0.5">
                      {f.icon}
                    </span>
                    <div>
                      <h3
                        className="font-semibold text-sm mb-1 text-gold-dim"
                        style={{
                          color: "var(--gold)",
                          fontFamily: "Fraunces, serif",
                          letterSpacing: "0.04em",
                        }}
                      >
                        {f.title}
                      </h3>
                      <p
                        className="text-sm"
                        style={{ color: "oklch(0.6 0.02 88)" }}
                      >
                        {f.desc}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Artist photo */}
          <div className="flex items-center justify-center">
            <div
              className="relative"
              style={{
                width: "320px",
                maxWidth: "100%",
                filter: "drop-shadow(0 0 40px rgba(212,175,55,0.35))",
              }}
            >
              {/* Gold outer glow ring */}
              <div
                className="absolute -inset-1 rounded-2xl"
                style={{
                  background:
                    "linear-gradient(135deg, rgba(212,175,55,0.6), rgba(212,140,0,0.3), rgba(212,175,55,0.6))",
                  borderRadius: "18px",
                  zIndex: 0,
                }}
              />
              <img
                src="/assets/uploads/png-1"
                alt="VS Style Artist"
                style={{
                  position: "relative",
                  zIndex: 1,
                  width: "100%",
                  borderRadius: "16px",
                  objectFit: "cover",
                  objectPosition: "top",
                  aspectRatio: "3/4",
                  border: "2px solid rgba(212,175,55,0.5)",
                  boxShadow:
                    "0 0 30px rgba(212,175,55,0.3), 0 0 60px rgba(212,175,55,0.15)",
                }}
              />
              {/* Gold label at bottom */}
              <div
                className="absolute bottom-4 left-1/2"
                style={{
                  transform: "translateX(-50%)",
                  zIndex: 2,
                  background: "rgba(10,10,10,0.75)",
                  border: "1px solid rgba(212,175,55,0.4)",
                  borderRadius: "999px",
                  padding: "4px 16px",
                  backdropFilter: "blur(8px)",
                }}
              >
                <span
                  style={{
                    color: "var(--gold)",
                    fontFamily: "Fraunces, serif",
                    fontSize: "0.85rem",
                    fontWeight: 600,
                    letterSpacing: "0.08em",
                    whiteSpace: "nowrap",
                  }}
                >
                  VS Style
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="gold-divider mt-16" />
      </div>

      <style>{`
        @keyframes spinSlow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .text-gold-dim { color: var(--gold-dim); }
      `}</style>
    </section>
  );
}

interface LatestSongsSectionProps {
  onPlaySong: (song: Song) => void;
}

function LatestSongsSection({ onPlaySong }: LatestSongsSectionProps) {
  const [filter, setFilter] = useState<FilterCategory>("all");
  const { data: songs, isLoading } = useAllSongs();

  const filtered = (songs ?? SAMPLE_SONGS).filter(
    (s) => filter === "all" || s.category === filter,
  );

  const tabs: { key: FilterCategory; label: string; ocid: string }[] = [
    { key: "all", label: "All", ocid: "songs.all.tab" },
    { key: "marathi", label: "Marathi", ocid: "songs.marathi.tab" },
    { key: "devotional", label: "Devotional", ocid: "songs.devotional.tab" },
    { key: "edit", label: "Edits", ocid: "songs.edit.tab" },
  ];

  return (
    <section
      id="songs"
      className="py-24 px-4 md:px-8"
      style={{ background: "oklch(0.08 0 0)" }}
    >
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <span className="section-eyebrow" style={{ textAlign: "center" }}>
            — Listen Now —
          </span>
          <h2
            className="section-heading mx-auto"
            style={{ display: "inline-block" }}
          >
            Latest Songs
          </h2>
          <p
            className="mt-5 text-sm"
            style={{
              color: "oklch(0.5 0.03 85)",
              fontFamily: "Sora, sans-serif",
              letterSpacing: "0.04em",
            }}
          >
            Stream our latest releases — Marathi, devotional &amp; music edits
          </p>
        </div>

        {/* Filter tabs */}
        <div className="flex items-center justify-center gap-2 flex-wrap mb-10">
          {tabs.map((t) => (
            <button
              key={t.key}
              type="button"
              data-ocid={t.ocid}
              onClick={() => setFilter(t.key)}
              className={`px-4 py-2 rounded-full text-sm font-medium tracking-wide transition-all duration-300 ${
                filter === t.key
                  ? "text-black"
                  : "text-gold hover:text-gold-bright"
              }`}
              style={
                filter === t.key
                  ? {
                      background: "var(--gold)",
                      boxShadow: "var(--gold-glow-sm)",
                      fontFamily: "Sora, sans-serif",
                    }
                  : {
                      background: "rgba(212,175,55,0.08)",
                      border: "1px solid rgba(212,175,55,0.25)",
                      color: "var(--gold)",
                      fontFamily: "Sora, sans-serif",
                    }
              }
              aria-pressed={filter === t.key}
            >
              {t.label}
            </button>
          ))}
        </div>

        {/* Song grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {isLoading ? (
            ["sk1", "sk2", "sk3", "sk4", "sk5", "sk6"].map((k) => (
              <SongCardSkeleton key={k} />
            ))
          ) : filtered.length > 0 ? (
            filtered
              .slice(0, 6)
              .map((song, i) => (
                <SongCard
                  key={`${song.youtubeId}-${i}`}
                  song={song}
                  index={i + 1}
                  onClick={onPlaySong}
                />
              ))
          ) : (
            <div
              className="col-span-full text-center py-16"
              data-ocid="songs.empty_state"
            >
              <Music
                size={48}
                style={{ color: "var(--gold-dim)", margin: "0 auto 1rem" }}
              />
              <p
                style={{
                  color: "oklch(0.5 0.02 88)",
                  fontFamily: "Sora, sans-serif",
                }}
              >
                No songs found in this category yet.
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

interface DevotionalSectionProps {
  onPlaySong: (song: Song) => void;
}

function DevotionalSection({ onPlaySong }: DevotionalSectionProps) {
  const { data: songs, isLoading } = useDevotionalSongs();

  return (
    <section
      id="devotional"
      className="devotional-section py-24 px-4 md:px-8"
      style={{ background: "oklch(0.09 0.004 88)" }}
    >
      <div className="devotional-bg" />
      <div
        className="absolute inset-0 pointer-events-none z-0"
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(139,92,246,0.06) 0%, transparent 65%)",
        }}
        aria-hidden="true"
      />

      <div className="max-w-6xl mx-auto relative z-10">
        <div className="text-center mb-12">
          <span
            className="section-eyebrow"
            style={{ color: "rgba(167, 139, 250, 0.6)", textAlign: "center" }}
          >
            — Spiritual &amp; Sacred —
          </span>
          <div className="flex items-center justify-center gap-3 mb-2">
            <Flame
              size={26}
              style={{
                color: "#f59e0b",
                filter: "drop-shadow(0 0 8px rgba(245,158,11,0.8))",
              }}
            />
            <h2
              className="section-heading"
              style={{
                color: "#c4b5fd",
                textShadow:
                  "0 0 15px rgba(139,92,246,0.8), 0 0 40px rgba(139,92,246,0.45), 0 0 80px rgba(139,92,246,0.2)",
              }}
            >
              Featured Devotional Music
            </h2>
            <Flame
              size={26}
              style={{
                color: "#f59e0b",
                filter: "drop-shadow(0 0 8px rgba(245,158,11,0.8))",
              }}
            />
          </div>
          <p
            className="text-sm uppercase mt-4"
            style={{
              color: "rgba(167, 139, 250, 0.6)",
              fontFamily: "Sora, sans-serif",
              letterSpacing: "0.28em",
              fontSize: "0.7rem",
            }}
          >
            Bhakti Songs &amp; Gunvant Baba Compositions
          </p>
          <div
            className="w-32 h-0.5 mx-auto mt-4"
            style={{
              background:
                "linear-gradient(to right, transparent, #a78bfa, transparent)",
              boxShadow: "0 0 8px rgba(139,92,246,0.5)",
            }}
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {isLoading
            ? ["dsk1", "dsk2", "dsk3"].map((k) => <SongCardSkeleton key={k} />)
            : (songs ?? SAMPLE_DEVOTIONAL).map((song, i) => (
                <button
                  key={`${song.youtubeId}-dev-${i}`}
                  type="button"
                  className="song-card w-full text-left"
                  onClick={() => onPlaySong(song)}
                  style={{
                    borderColor: "rgba(139,92,246,0.3)",
                    transition:
                      "transform 0.3s ease, box-shadow 0.3s ease, border-color 0.3s ease",
                  }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLElement).style.boxShadow =
                      "0 0 20px rgba(139,92,246,0.5), 0 0 40px rgba(139,92,246,0.25)";
                    (e.currentTarget as HTMLElement).style.borderColor =
                      "#a78bfa";
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLElement).style.boxShadow = "none";
                    (e.currentTarget as HTMLElement).style.borderColor =
                      "rgba(139,92,246,0.3)";
                  }}
                  aria-label={`Play ${song.title}`}
                >
                  <div className="song-card-thumb">
                    <img
                      src={`https://img.youtube.com/vi/${song.youtubeId}/maxresdefault.jpg`}
                      alt={song.title}
                      loading="lazy"
                      onError={(e) => {
                        (e.target as HTMLImageElement).src =
                          `https://img.youtube.com/vi/${song.youtubeId}/hqdefault.jpg`;
                      }}
                    />
                    <div className="song-card-overlay">
                      <div
                        className="play-btn-icon"
                        style={{
                          background: "#a78bfa",
                          boxShadow:
                            "0 0 20px rgba(139,92,246,0.7), 0 0 40px rgba(139,92,246,0.4)",
                        }}
                      >
                        <Play
                          fill="#fff"
                          color="#fff"
                          size={20}
                          style={{ marginLeft: 3 }}
                        />
                      </div>
                    </div>
                  </div>
                  <div className="p-4">
                    <CategoryBadge category={song.category} />
                    <p
                      className="mt-2 leading-snug"
                      style={{
                        color: "oklch(0.88 0.03 88)",
                        fontFamily: "Sora, sans-serif",
                        fontSize: "0.95rem",
                        fontWeight: 600,
                      }}
                    >
                      {song.title}
                    </p>
                  </div>
                </button>
              ))}
        </div>
      </div>
    </section>
  );
}

function GallerySection() {
  return (
    <section
      id="gallery"
      className="py-24 px-4 md:px-8"
      style={{ background: "oklch(0.08 0 0)" }}
    >
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <span className="section-eyebrow" style={{ textAlign: "center" }}>
            — Visual Stories —
          </span>
          <h2
            className="section-heading mx-auto"
            style={{ display: "inline-block" }}
          >
            Gallery
          </h2>
          <p
            className="mt-5 text-sm"
            style={{
              color: "oklch(0.5 0.03 85)",
              fontFamily: "Sora, sans-serif",
              letterSpacing: "0.04em",
            }}
          >
            Visual stories from VS Style music universe
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {GALLERY_IMAGES.map((img, i) => (
            <div
              key={img.src}
              className="gallery-item"
              style={{
                aspectRatio: "1/1",
                gridColumn: i === 0 || i === 4 ? "span 1" : "span 1",
              }}
              role="img"
              aria-label={img.alt}
            >
              <img src={img.src} alt={img.alt} loading="lazy" />
              <div
                className="absolute inset-0 flex items-end p-3 opacity-0 hover:opacity-100 transition-opacity duration-300"
                style={{
                  background:
                    "linear-gradient(to top, rgba(0,0,0,0.7) 0%, transparent 50%)",
                }}
              >
                <p
                  className="text-xs font-medium"
                  style={{
                    color: "var(--gold)",
                    fontFamily: "Sora, sans-serif",
                  }}
                >
                  {img.alt}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function SubscribeSection() {
  return (
    <section
      id="subscribe"
      className="subscribe-section py-32 px-4 text-center"
    >
      <div className="max-w-2xl mx-auto">
        <div className="flex justify-center mb-4">
          <Equalizer />
        </div>
        <span
          className="section-eyebrow"
          style={{
            textAlign: "center",
            display: "block",
            marginBottom: "1.25rem",
          }}
        >
          — Join the Family —
        </span>
        <h2
          className="font-display font-bold mb-6"
          style={{
            fontFamily: "Fraunces, serif",
            fontSize: "clamp(2.75rem, 8vw, 5.5rem)",
            lineHeight: 1.0,
            color: "var(--gold-bright)",
            textShadow:
              "0 0 10px rgba(255,230,120,1), 0 0 30px rgba(255,193,7,0.9), 0 0 70px rgba(255,193,7,0.5), 0 0 130px rgba(212,140,0,0.25)",
          }}
        >
          Subscribe to
          <br />
          <span
            style={{
              background:
                "linear-gradient(135deg, var(--gold-bright), var(--gold), var(--gold-dim))",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            VS Style
          </span>
        </h2>
        <p
          className="text-base mb-10"
          style={{
            color: "oklch(0.62 0.04 85)",
            fontFamily: "Sora, sans-serif",
            maxWidth: "420px",
            margin: "0 auto 2.5rem",
          }}
        >
          Join our growing family of music lovers. New songs every week!
        </p>
        <a
          href="https://www.youtube.com/@vsstyle-b7i"
          target="_blank"
          rel="noopener noreferrer"
          className="subscribe-btn"
          data-ocid="subscribe.primary_button"
          aria-label="Subscribe to VS Style on YouTube"
        >
          <span className="flex items-center gap-2">
            <Youtube size={22} />
            Subscribe Now
          </span>
        </a>

        <div className="flex justify-center mt-12">
          <Equalizer />
        </div>
      </div>
    </section>
  );
}

function Footer() {
  const year = new Date().getFullYear();
  const socialLinks = [
    {
      href: "https://www.youtube.com/@vsstyle-b7i",
      label: "YouTube",
      icon: <Youtube size={22} color="#ff0000" />,
    },
    {
      href: "https://www.instagram.com",
      label: "Instagram",
      icon: <Instagram size={22} color="#e1306c" />,
    },
    {
      href: "https://www.facebook.com",
      label: "Facebook",
      icon: <Facebook size={22} color="#1877f2" />,
    },
  ];

  const navLinks = [
    { label: "Home", href: "#home" },
    { label: "About", href: "#about" },
    { label: "Songs", href: "#songs" },
    { label: "Devotional", href: "#devotional" },
    { label: "Gallery", href: "#gallery" },
    { label: "Subscribe", href: "#subscribe" },
  ];

  return (
    <footer
      className="py-12 px-4 text-center"
      style={{
        background: "oklch(0.07 0 0)",
        borderTop: "1px solid rgba(212,175,55,0.15)",
      }}
    >
      <div className="max-w-4xl mx-auto">
        {/* Logo */}
        <div
          className="text-3xl font-bold mb-6"
          style={{
            fontFamily: "Fraunces, serif",
            color: "var(--gold)",
            textShadow: "var(--gold-glow-sm)",
            letterSpacing: "0.06em",
          }}
        >
          VS Style
        </div>

        {/* Social icons */}
        <div className="flex items-center justify-center gap-4 mb-8">
          {socialLinks.map((s) => (
            <a
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              className="social-icon"
              aria-label={s.label}
            >
              {s.icon}
            </a>
          ))}
        </div>

        {/* Nav links */}
        <nav className="flex flex-wrap justify-center gap-4 mb-8">
          {navLinks.map((l) => (
            <a
              key={l.label}
              href={l.href}
              className="nav-link text-xs"
              style={{ color: "oklch(0.5 0.02 85)" }}
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="gold-divider mb-8" />

        <p
          className="text-xs mb-2"
          style={{
            color: "oklch(0.45 0.02 85)",
            fontFamily: "Sora, sans-serif",
          }}
        >
          © {year} VS Style Music. All rights reserved.
        </p>
        <p
          className="text-xs"
          style={{
            color: "oklch(0.38 0.02 85)",
            fontFamily: "Sora, sans-serif",
          }}
        >
          Built with{" "}
          <Heart
            size={12}
            style={{
              display: "inline",
              color: "var(--gold)",
              verticalAlign: "middle",
            }}
          />{" "}
          using{" "}
          <a
            href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(
              window.location.hostname,
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              color: "var(--gold-dim)",
              textDecoration: "underline",
              textUnderlineOffset: "3px",
            }}
          >
            caffeine.ai
          </a>
        </p>
      </div>
    </footer>
  );
}

// ─── Navbar ───────────────────────────────────────────────────────────────────

function Navbar() {
  const scrolled = useScrolled();
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems = [
    { label: "Home", href: "#home", ocid: "nav.home.link" },
    { label: "About", href: "#about", ocid: "nav.about.link" },
    { label: "Songs", href: "#songs", ocid: "nav.songs.link" },
    { label: "Devotional", href: "#devotional", ocid: "nav.devotional.link" },
    { label: "Gallery", href: "#gallery", ocid: "nav.gallery.link" },
    { label: "Subscribe", href: "#subscribe", ocid: "nav.subscribe.link" },
  ];

  const scrollTo = useCallback((href: string) => {
    const id = href.replace("#", "");
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMobileOpen(false);
  }, []);

  return (
    <>
      <nav
        className={`navbar ${scrolled ? "navbar-scrolled" : "navbar-transparent"}`}
      >
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <button
            type="button"
            className="nav-logo"
            style={{
              background: "none",
              border: "none",
              padding: 0,
              cursor: "pointer",
            }}
            onClick={() => scrollTo("#home")}
          >
            VS Style
          </button>

          {/* Desktop links */}
          <div className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              <a
                key={item.ocid}
                href={item.href}
                className="nav-link"
                data-ocid={item.ocid}
                onClick={(e) => {
                  e.preventDefault();
                  scrollTo(item.href);
                }}
              >
                {item.label}
              </a>
            ))}
          </div>

          {/* Mobile hamburger */}
          <button
            type="button"
            className="md:hidden flex items-center justify-center w-10 h-10 rounded"
            style={{
              color: "var(--gold)",
              background: "rgba(212,175,55,0.08)",
              border: "1px solid rgba(212,175,55,0.2)",
            }}
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      {/* Mobile overlay backdrop */}
      {mobileOpen && (
        <button
          type="button"
          className="fixed inset-0 z-[150] bg-black/60 md:hidden"
          style={{ border: "none", cursor: "default" }}
          onClick={() => setMobileOpen(false)}
          aria-label="Close menu"
          tabIndex={-1}
        />
      )}

      {/* Mobile Menu */}
      <div className={`mobile-menu md:hidden ${mobileOpen ? "open" : ""}`}>
        <button
          type="button"
          className="absolute top-4 right-4 w-10 h-10 flex items-center justify-center"
          style={{ color: "var(--gold)" }}
          onClick={() => setMobileOpen(false)}
          aria-label="Close menu"
        >
          <X size={22} />
        </button>
        <div
          className="text-xl font-bold mb-8"
          style={{ fontFamily: "Fraunces, serif", color: "var(--gold)" }}
        >
          VS Style
        </div>
        {navItems.map((item) => (
          <a
            key={item.ocid}
            href={item.href}
            className="mobile-menu-link"
            data-ocid={item.ocid}
            onClick={(e) => {
              e.preventDefault();
              scrollTo(item.href);
            }}
          >
            {item.label}
          </a>
        ))}
      </div>
    </>
  );
}

// ─── App ──────────────────────────────────────────────────────────────────────

export default function App() {
  const [activeVideo, setActiveVideo] = useState<Song | null>(null);

  const handlePlaySong = useCallback((song: Song) => {
    setActiveVideo(song);
    document.body.style.overflow = "hidden";
  }, []);

  const handleCloseModal = useCallback(() => {
    setActiveVideo(null);
    document.body.style.overflow = "";
  }, []);

  return (
    <div
      className="min-h-screen"
      style={{ background: "#0a0a0a", color: "oklch(0.93 0.02 88)" }}
    >
      <Navbar />

      <main>
        <HeroSection />
        <AboutSection />
        <LatestSongsSection onPlaySong={handlePlaySong} />
        <DevotionalSection onPlaySong={handlePlaySong} />
        <GallerySection />
        <SubscribeSection />
      </main>

      <Footer />

      {activeVideo && (
        <VideoModal song={activeVideo} onClose={handleCloseModal} />
      )}
    </div>
  );
}
