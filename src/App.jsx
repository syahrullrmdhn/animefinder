import React, { useEffect, useRef, useState } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { SectionHeader } from "@/components/layout/SectionHeader";
import { AnimeRow } from "@/components/anime/AnimeRow";
import { AnimeGrid } from "@/components/anime/AnimeGrid";
import { AnimeDetailModal } from "@/components/anime/AnimeDetailModal";
import { EmptyState } from "@/components/anime/EmptyState";
import {
  AnimeRowSkeleton,
  AnimeGridSkeleton,
} from "@/components/anime/SkeletonGroups";
import {
  getSeasonNow,
  getTopAnime,
  getTopAiring,
  getTopUpcoming,
  searchAnime,
} from "@/hooks/useAnimeApi";
import { Button } from "@/components/ui/button";

function App() {
  const [query, setQuery] = useState("");

  const [seasonNow, setSeasonNow] = useState([]);
  const [topAiring, setTopAiring] = useState([]);
  const [topAnime, setTopAnime] = useState([]);
  const [topUpcoming, setTopUpcoming] = useState([]);
  const [searchResults, setSearchResults] = useState([]);

  const [loadingSeason, setLoadingSeason] = useState(true);
  const [loadingTopAiring, setLoadingTopAiring] = useState(true);
  const [loadingTopAnime, setLoadingTopAnime] = useState(true);
  const [loadingUpcoming, setLoadingUpcoming] = useState(true);
  const [loadingSearch, setLoadingSearch] = useState(false);

  const [errorSearch, setErrorSearch] = useState("");

  const [selectedAnime, setSelectedAnime] = useState(null);
  const [detailOpen, setDetailOpen] = useState(false);

  // refs untuk scroll nav
  const refSeason = useRef(null);
  const refTopAiring = useRef(null);
  const refTopAnime = useRef(null);
  const refUpcoming = useRef(null);
  const refSearch = useRef(null);

  // initial load data utama
  useEffect(() => {
    (async () => {
      try {
        const [season, airing, top, upcoming] = await Promise.all([
          getSeasonNow(12),
          getTopAiring(10),
          getTopAnime(10),
          getTopUpcoming(10),
        ]);
        setSeasonNow(season);
        setTopAiring(airing);
        setTopAnime(top);
        setTopUpcoming(upcoming);
      } catch (err) {
        console.error("Init fetch error:", err);
      } finally {
        setLoadingSeason(false);
        setLoadingTopAiring(false);
        setLoadingTopAnime(false);
        setLoadingUpcoming(false);
      }
    })();
  }, []);

  // search
  const doSearch = async () => {
    if (!query.trim()) return;
    setLoadingSearch(true);
    setErrorSearch("");
    setSearchResults([]);

    try {
      const results = await searchAnime(query, 24);
      setSearchResults(results);
      if (refSearch.current) {
        refSearch.current.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    } catch (err) {
      console.error("Search error:", err);
      setErrorSearch("Gagal mengambil data, coba lagi ya ✨");
    } finally {
      setLoadingSearch(false);
    }
  };

  // nav click → scroll ke section
  const handleNavClick = (id) => {
    const map = {
      "season": refSeason,
      "top-airing": refTopAiring,
      "top-anime": refTopAnime,
      "upcoming": refUpcoming,
      "search": refSearch,
    };
    const target = map[id];
    if (target?.current) {
      target.current.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  // pilih anime → buka modal
  const handleSelectAnime = (anime) => {
    setSelectedAnime(anime);
    setDetailOpen(true);
  };

  const closeDetail = () => {
    setDetailOpen(false);
    setSelectedAnime(null);
  };

  // quick search dari hero
  const quickSearch = (title) => {
    setQuery(title);
    // jalankan setelah state ke-update
    setTimeout(doSearch, 0);
  };

  return (
    <div className="min-h-screen bg-[#020817] text-slate-50">
      <Navbar
        query={query}
        onQueryChange={setQuery}
        onSearch={doSearch}
        onNavClick={handleNavClick}
      />

      <main className="mx-auto flex max-w-6xl flex-col gap-8 px-4 py-6">
        {/* HERO ala MyAnimeList */}
        <section className="overflow-hidden rounded-3xl bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 px-6 py-6 shadow-[0_24px_80px_rgba(37,99,235,0.45)]">
          <h1 className="text-2xl font-semibold md:text-3xl">
            Discover Your Next Favorite Anime
          </h1>
          <p className="mt-2 max-w-2xl text-[10px] text-blue-100">
            Track, explore, dan temukan anime menggunakan data langsung dari
            MyAnimeList (via Jikan API). Fokus sebagai katalog & demo API, jadi
            tanpa login atau fitur sosial yang ribet.
          </p>
          <div className="mt-4 flex flex-wrap items-center gap-2 text-[9px]">
            <Button
              className="px-4 py-1.5"
              onClick={() => handleNavClick("season")}
            >
              Browse Season Now
            </Button>
            <Button
              variant="outline"
              className="px-4 py-1.5"
              onClick={() => handleNavClick("top-anime")}
            >
              Lihat Top Anime
            </Button>
            <div className="ml-1 flex flex-wrap gap-1">
              {["One Piece", "Bleach", "Naruto", "Frieren"].map((tag) => (
                <button
                  key={tag}
                  type="button"
                  onClick={() => quickSearch(tag)}
                  className="rounded-full bg-white/10 px-2 py-0.5 text-[9px] text-blue-100 hover:bg-white/20"
                >
                  #{tag}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* SEASON NOW */}
        <section ref={refSeason}>
          <SectionHeader
            title="Fall / Current Season Anime"
            subtitle="Anime yang sedang tayang musim ini."
            right="Source: /seasons/now"
          />
          {loadingSeason && <AnimeRowSkeleton />}

          {!loadingSeason && seasonNow.length > 0 && (
            <AnimeRow data={seasonNow} onSelect={handleSelectAnime} />
          )}

          {!loadingSeason && seasonNow.length === 0 && (
            <p className="text-[9px] text-slate-500">
              Data tidak tersedia (mungkin API sedang limit). Coba refresh atau cek lagi nanti.
            </p>
          )}
        </section>

        {/* TOP AIRING */}
        <section ref={refTopAiring}>
          <SectionHeader
            title="Top Airing Anime"
            subtitle="Anime yang sedang tayang dengan rating tertinggi."
            right="Source: /top/anime?filter=airing"
          />
          {loadingTopAiring && <AnimeRowSkeleton />}

          {!loadingTopAiring && topAiring.length > 0 && (
            <AnimeRow
              data={topAiring}
              onSelect={handleSelectAnime}
              showIndex
            />
          )}

          {!loadingTopAiring && topAiring.length === 0 && (
            <p className="text-[9px] text-slate-500">
              Belum ada data top airing (API bermasalah / kosong).
            </p>
          )}
        </section>

        {/* TOP ANIME ALL TIME */}
        <section ref={refTopAnime}>
          <SectionHeader
            title="Top Anime Sepanjang Masa"
            subtitle="Pilihan komunitas dengan skor tertinggi."
            right="Source: /top/anime"
          />
          {loadingTopAnime && <AnimeRowSkeleton />}

          {!loadingTopAnime && topAnime.length > 0 && (
            <AnimeRow
              data={topAnime}
              onSelect={handleSelectAnime}
              showIndex
            />
          )}

          {!loadingTopAnime && topAnime.length === 0 && (
            <p className="text-[9px] text-slate-500">
              Tidak dapat memuat top anime. Cek koneksi atau limit API.
            </p>
          )}
        </section>

        {/* TOP UPCOMING */}
        <section ref={refUpcoming}>
          <SectionHeader
            title="Top Upcoming Anime"
            subtitle="Judul-judul yang paling dinantikan."
            right="Source: /top/anime?filter=upcoming"
          />
          {loadingUpcoming && <AnimeRowSkeleton />}

          {!loadingUpcoming && topUpcoming.length > 0 && (
            <AnimeRow
              data={topUpcoming}
              onSelect={handleSelectAnime}
              showIndex
            />
          )}

          {!loadingUpcoming && topUpcoming.length === 0 && (
            <p className="text-[9px] text-slate-500">
              Upcoming belum tersedia atau API bermasalah.
            </p>
          )}
        </section>

        {/* SEARCH RESULTS */}
        <section ref={refSearch}>
          <SectionHeader
            title="Search Results"
            subtitle={
              searchResults.length
                ? `Menampilkan hasil untuk "${query}". Klik kartu untuk detail.`
                : "Gunakan search bar di navbar untuk mencari judul anime."
            }
          />

          {errorSearch && (
            <p className="mb-2 text-[10px] text-red-400">
              {errorSearch}
            </p>
          )}

          {loadingSearch && <AnimeGridSkeleton />}

          {!loadingSearch && searchResults.length > 0 && (
            <AnimeGrid
              data={searchResults}
              onSelect={handleSelectAnime}
            />
          )}

          {!loadingSearch &&
            !errorSearch &&
            !searchResults.length &&
            !query && <EmptyState />}

          {!loadingSearch &&
            !errorSearch &&
            query &&
            searchResults.length === 0 && (
              <p className="mt-1 text-[10px] text-slate-400">
                Tidak ditemukan anime dengan judul tersebut.
              </p>
            )}
        </section>
      </main>

      <AnimeDetailModal
        open={detailOpen}
        anime={selectedAnime}
        onClose={closeDetail}
      />
    </div>
  );
}

export default App;
