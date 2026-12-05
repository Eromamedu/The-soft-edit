// // // // // // // import { useMemo, useState } from "react";
// // // // // // // import {
// // // // // // //   ArrowLeft,
// // // // // // //   ArrowUpRight,
// // // // // // //   Search,
// // // // // // //   SlidersHorizontal,
// // // // // // //   X,
// // // // // // // } from "lucide-react";

// // // // // // // import {
// // // // // // //   COLLECTIONS,
// // // // // // //   STORE_PRODUCTS,
// // // // // // //   slugify,
// // // // // // // } from "../data/catalog";

// // // // // // // import {
// // // // // // //   Eyebrow,
// // // // // // //   ProductCard,
// // // // // // //   Reveal,
// // // // // // //   type CommerceProps,
// // // // // // // } from "../components/ui";

// // // // // // // type Sort = "featured" | "low" | "high" | "az";

// // // // // // // const PRICE_BANDS: [string, number, number][] = [
// // // // // // //   ["Any price", 0, Infinity],
// // // // // // //   ["Under ₦10,000", 0, 10000],
// // // // // // //   ["₦10,000 – ₦20,000", 10000, 20000],
// // // // // // //   ["₦20,000 – ₦40,000", 20000, 40000],
// // // // // // //   ["Over ₦40,000", 40000, Infinity],
// // // // // // // ];

// // // // // // // /** Searchable, filterable, sortable grid. Used by the full product line and every collection page. */
// // // // // // // export function FilterableGrid({
// // // // // // //   fixedCategory,
// // // // // // //   onAddToBag,
// // // // // // //   saved,
// // // // // // //   onToggleSaved,
// // // // // // //   go,
// // // // // // // }: CommerceProps & { fixedCategory?: string }) {
// // // // // // //   const [q, setQ] = useState("");
// // // // // // //   const [cat, setCat] = useState(fixedCategory ?? "All");
// // // // // // //   const [sort, setSort] = useState<Sort>("featured");
// // // // // // //   const [band, setBand] = useState(0);
// // // // // // //   const [onlyNew, setOnlyNew] = useState(false);

// // // // // // //   const results = useMemo(() => {
// // // // // // //     const term = q.trim().toLowerCase();
// // // // // // //     const [, lo, hi] = PRICE_BANDS[band];

// // // // // // //     let list = STORE_PRODUCTS.filter((p) => {
// // // // // // //       if (fixedCategory && p.category !== fixedCategory) return false;
// // // // // // //       if (!fixedCategory && cat !== "All" && p.category !== cat) return false;

// // // // // // //       if (
// // // // // // //         term &&
// // // // // // //         !`${p.name} ${p.category} ${p.tag ?? ""}`
// // // // // // //           .toLowerCase()
// // // // // // //           .includes(term)
// // // // // // //       ) {
// // // // // // //         return false;
// // // // // // //       }

// // // // // // //       if (p.price < lo || p.price >= hi) return false;
// // // // // // //       if (onlyNew && p.tag !== "NEW") return false;

// // // // // // //       return true;
// // // // // // //     });

// // // // // // //     if (sort === "low") {
// // // // // // //       list = [...list].sort((a, b) => a.price - b.price);
// // // // // // //     }

// // // // // // //     if (sort === "high") {
// // // // // // //       list = [...list].sort((a, b) => b.price - a.price);
// // // // // // //     }

// // // // // // //     if (sort === "az") {
// // // // // // //       list = [...list].sort((a, b) => a.name.localeCompare(b.name));
// // // // // // //     }

// // // // // // //     return list;
// // // // // // //   }, [q, cat, sort, band, onlyNew, fixedCategory]);

// // // // // // //   const hasFilters =
// // // // // // //     q ||
// // // // // // //     (!fixedCategory && cat !== "All") ||
// // // // // // //     band !== 0 ||
// // // // // // //     onlyNew ||
// // // // // // //     sort !== "featured";

// // // // // // //   function reset() {
// // // // // // //     setQ("");
// // // // // // //     setCat(fixedCategory ?? "All");
// // // // // // //     setSort("featured");
// // // // // // //     setBand(0);
// // // // // // //     setOnlyNew(false);
// // // // // // //   }

// // // // // // //   const select =
// // // // // // //     "min-h-12 border border-[#D8C8B7] bg-[#F7F2EA] px-4 text-xs text-[#5A4037] outline-none transition-colors focus:border-[#4B165C]";

// // // // // // //   return (
// // // // // // //     <div>
// // // // // // //       <div className="border-y border-[#E6D9CA] py-6">
// // // // // // //         <div className="flex flex-col gap-4 lg:flex-row lg:items-center">
// // // // // // //           <label className="relative flex-1">
// // // // // // //             <span className="sr-only">Search products</span>

// // // // // // //             <Search
// // // // // // //               size={18}
// // // // // // //               className="absolute left-4 top-1/2 -translate-y-1/2 text-[#9A8061]"
// // // // // // //             />

// // // // // // //             <input
// // // // // // //               type="search"
// // // // // // //               value={q}
// // // // // // //               onChange={(e) => setQ(e.target.value)}
// // // // // // //               placeholder="Search pots, bags, mirrors, candles…"
// // // // // // //               className="min-h-12 w-full border border-[#D8C8B7] bg-[#F7F2EA] pl-11 pr-4 text-sm text-[#5A4037] outline-none transition-all placeholder:text-[#98877D] focus:border-[#4B165C] focus:ring-2 focus:ring-[#4B165C]/10"
// // // // // // //             />
// // // // // // //           </label>

// // // // // // //           <div className="flex flex-wrap items-center gap-3">
// // // // // // //             <SlidersHorizontal
// // // // // // //               size={17}
// // // // // // //               className="hidden text-[#9A8061] sm:block"
// // // // // // //             />

// // // // // // //             <select
// // // // // // //               aria-label="Price"
// // // // // // //               value={band}
// // // // // // //               onChange={(e) => setBand(Number(e.target.value))}
// // // // // // //               className={select}
// // // // // // //             >
// // // // // // //               {PRICE_BANDS.map(([label], i) => (
// // // // // // //                 <option key={label} value={i}>
// // // // // // //                   {label}
// // // // // // //                 </option>
// // // // // // //               ))}
// // // // // // //             </select>

// // // // // // //             <select
// // // // // // //               aria-label="Sort"
// // // // // // //               value={sort}
// // // // // // //               onChange={(e) => setSort(e.target.value as Sort)}
// // // // // // //               className={select}
// // // // // // //             >
// // // // // // //               <option value="featured">Featured</option>
// // // // // // //               <option value="low">Price: low to high</option>
// // // // // // //               <option value="high">Price: high to low</option>
// // // // // // //               <option value="az">Name: A to Z</option>
// // // // // // //             </select>

// // // // // // //             <button
// // // // // // //               type="button"
// // // // // // //               aria-pressed={onlyNew}
// // // // // // //               onClick={() => setOnlyNew((v) => !v)}
// // // // // // //               className={`min-h-12 border px-5 text-[10px] font-semibold tracking-[0.14em] transition-all duration-300 ${
// // // // // // //                 onlyNew
// // // // // // //                   ? "border-[#4B165C] bg-[#4B165C] text-[#F7F2EA]"
// // // // // // //                   : "border-[#D8C8B7] text-[#6D594D] hover:border-[#4B165C] hover:text-[#4B165C]"
// // // // // // //               }`}
// // // // // // //             >
// // // // // // //               NEW IN
// // // // // // //             </button>
// // // // // // //           </div>
// // // // // // //         </div>

// // // // // // //         {!fixedCategory && (
// // // // // // //           <div className="mt-5 flex flex-wrap gap-2">
// // // // // // //             {["All", ...COLLECTIONS.map((c) => c.name)].map((name) => (
// // // // // // //               <button
// // // // // // //                 key={name}
// // // // // // //                 type="button"
// // // // // // //                 onClick={() => setCat(name)}
// // // // // // //                 aria-pressed={cat === name}
// // // // // // //                 className={`rounded-full border px-4 py-2.5 text-[10px] transition-all duration-300 sm:text-xs ${
// // // // // // //                   cat === name
// // // // // // //                     ? "border-[#4B165C] bg-[#4B165C] text-[#F7F2EA] shadow-md"
// // // // // // //                     : "border-[#CDBBAA] bg-[#F7F2EA]/60 text-[#6D594D] hover:border-[#4B165C] hover:text-[#4B165C]"
// // // // // // //                 }`}
// // // // // // //               >
// // // // // // //                 {name}
// // // // // // //               </button>
// // // // // // //             ))}
// // // // // // //           </div>
// // // // // // //         )}
// // // // // // //       </div>

// // // // // // //       <div className="flex items-center justify-between py-5 text-xs text-[#89766A]">
// // // // // // //         <p>
// // // // // // //           Showing{" "}
// // // // // // //           <span className="font-semibold text-[#4B165C]">
// // // // // // //             {results.length}
// // // // // // //           </span>{" "}
// // // // // // //           lovely {results.length === 1 ? "find" : "finds"}
// // // // // // //         </p>

// // // // // // //         {hasFilters && (
// // // // // // //           <button
// // // // // // //             type="button"
// // // // // // //             onClick={reset}
// // // // // // //             className="flex items-center gap-1.5 text-[#4B165C] underline underline-offset-4"
// // // // // // //           >
// // // // // // //             <X size={13} />
// // // // // // //             Clear filters
// // // // // // //           </button>
// // // // // // //         )}
// // // // // // //       </div>

// // // // // // //       {results.length === 0 ? (
// // // // // // //         <div className="py-20 text-center">
// // // // // // //           <p className="font-serif text-3xl italic text-[#4B165C]">
// // // // // // //             Nothing quite like that, yet.
// // // // // // //           </p>

// // // // // // //           <p className="mt-3 text-sm text-[#89766A]">
// // // // // // //             Try another word or clear your filters.
// // // // // // //           </p>

// // // // // // //           <button
// // // // // // //             type="button"
// // // // // // //             onClick={reset}
// // // // // // //             className="mt-7 border border-[#4B165C] px-7 py-4 text-[10px] font-semibold tracking-[0.15em] text-[#4B165C] hover:bg-[#4B165C] hover:text-[#F7F2EA]"
// // // // // // //           >
// // // // // // //             CLEAR FILTERS
// // // // // // //           </button>
// // // // // // //         </div>
// // // // // // //       ) : (
// // // // // // //         <div className="grid grid-cols-2 gap-x-3 gap-y-10 sm:gap-x-5 sm:gap-y-14 lg:grid-cols-4">
// // // // // // //           {results.map((p, i) => (
// // // // // // //             <Reveal key={p.id} delay={(i % 4) * 90}>
// // // // // // //               <ProductCard
// // // // // // //                 product={p}
// // // // // // //                 variant="overlay"
// // // // // // //                 onAddToBag={onAddToBag}
// // // // // // //                 isSaved={saved.includes(p.id)}
// // // // // // //                 onToggleSaved={onToggleSaved}
// // // // // // //                 go={go}
// // // // // // //               />
// // // // // // //             </Reveal>
// // // // // // //           ))}
// // // // // // //         </div>
// // // // // // //       )}
// // // // // // //     </div>
// // // // // // //   );
// // // // // // // }

// // // // // // // export default function ProductLinePage(props: CommerceProps) {
// // // // // // //   return (
// // // // // // //     <section className="relative overflow-hidden bg-[#EFE6DC] px-5 pb-24 pt-36 sm:px-10 sm:pt-44 lg:pb-32">
// // // // // // //       <div className="pointer-events-none absolute -right-40 top-24 h-96 w-96 rounded-full border border-[#B99A62]/20" />

// // // // // // //       <div className="relative mx-auto max-w-[1500px]">

// // // // // // //         {/* Back to Home */}
// // // // // // //         <button
// // // // // // //           type="button"
// // // // // // //           onClick={() => props.go("/")}
// // // // // // //           className="group mb-10 inline-flex items-center gap-3 text-[10px] font-semibold tracking-[0.16em] text-[#4B165C] transition-colors duration-300 hover:text-[#9A8061]"
// // // // // // //         >
// // // // // // //           <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[#B99A62]/50 transition-all duration-300 group-hover:border-[#4B165C] group-hover:bg-[#4B165C] group-hover:text-[#F7F2EA]">
// // // // // // //             <ArrowLeft size={15} />
// // // // // // //           </span>

// // // // // // //           BACK TO HOME
// // // // // // //         </button>

// // // // // // //         <Eyebrow>THE FULL EDIT</Eyebrow>

// // // // // // //         <h1 className="mt-6 font-serif text-5xl leading-[1.05] tracking-[-0.045em] text-[#4B165C] sm:text-6xl lg:text-7xl">
// // // // // // //           The Soft Edit
// // // // // // //           <br />
// // // // // // //           <em className="text-[#9A8061]">Product Line.</em>
// // // // // // //         </h1>

// // // // // // //         <p className="mt-6 max-w-xl text-sm leading-8 text-[#7A685E] sm:text-base">
// // // // // // //           Every piece in the store, in one place. Hover for the details, tap
// // // // // // //           the heart to save your favourites.
// // // // // // //         </p>

// // // // // // //         <div className="mt-12">
// // // // // // //           <FilterableGrid {...props} />
// // // // // // //         </div>

// // // // // // //         <div className="mt-20 flex flex-wrap items-center justify-center gap-4 text-center">
// // // // // // //           <span className="h-px w-10 bg-[#B99A62]/70" />

// // // // // // //           <p className="font-serif text-lg italic text-[#7D8768]">
// // // // // // //             Live beautifully.
// // // // // // //           </p>

// // // // // // //           <span className="h-px w-10 bg-[#B99A62]/70" />
// // // // // // //         </div>

// // // // // // //         <div className="mt-6 text-center">
// // // // // // //           <button
// // // // // // //             type="button"
// // // // // // //             onClick={() =>
// // // // // // //               props.go("/collection/" + slugify("Pots"))
// // // // // // //             }
// // // // // // //             className="inline-flex items-center gap-3 text-[10px] font-semibold tracking-[0.16em] text-[#4B165C]"
// // // // // // //           >
// // // // // // //             BROWSE BY COLLECTION
// // // // // // //             <ArrowUpRight size={15} />
// // // // // // //           </button>
// // // // // // //         </div>
// // // // // // //       </div>
// // // // // // //     </section>
// // // // // // //   );
// // // // // // // }

// // // // // // import { useMemo, useState } from "react";
// // // // // // import {
// // // // // //   ArrowLeft,
// // // // // //   ArrowUpRight,
// // // // // //   Search,
// // // // // //   SlidersHorizontal,
// // // // // //   X,
// // // // // // } from "lucide-react";

// // // // // // import {
// // // // // //   COLLECTIONS,
// // // // // //   STORE_PRODUCTS,
// // // // // //   slugify,
// // // // // // } from "../data/catalog";

// // // // // // import {
// // // // // //   Eyebrow,
// // // // // //   ProductCard,
// // // // // //   Reveal,
// // // // // //   type CommerceProps,
// // // // // // } from "../components/ui";

// // // // // // type Sort = "featured" | "low" | "high" | "az";

// // // // // // const INITIAL_VISIBLE_COUNT = 35;

// // // // // // const PRICE_BANDS: [string, number, number][] = [
// // // // // //   ["Any price", 0, Infinity],
// // // // // //   ["Under ₦10,000", 0, 10000],
// // // // // //   ["₦10,000 – ₦20,000", 10000, 20000],
// // // // // //   ["₦20,000 – ₦40,000", 20000, 40000],
// // // // // //   ["Over ₦40,000", 40000, Infinity],
// // // // // // ];

// // // // // // /** Searchable, filterable, sortable grid. Used by the full product line and every collection page. */
// // // // // // export function FilterableGrid({
// // // // // //   fixedCategory,
// // // // // //   onAddToBag,
// // // // // //   saved,
// // // // // //   onToggleSaved,
// // // // // //   go,
// // // // // // }: CommerceProps & { fixedCategory?: string }) {
// // // // // //   const [q, setQ] = useState("");
// // // // // //   const [cat, setCat] = useState(fixedCategory ?? "All");
// // // // // //   const [sort, setSort] = useState<Sort>("featured");
// // // // // //   const [band, setBand] = useState(0);
// // // // // //   const [onlyNew, setOnlyNew] = useState(false);
// // // // // //   const [visibleCount, setVisibleCount] = useState(
// // // // // //     INITIAL_VISIBLE_COUNT,
// // // // // //   );

// // // // // //   const results = useMemo(() => {
// // // // // //     const term = q.trim().toLowerCase();
// // // // // //     const [, lo, hi] = PRICE_BANDS[band];

// // // // // //     let list = STORE_PRODUCTS.filter((p) => {
// // // // // //       if (fixedCategory && p.category !== fixedCategory) return false;
// // // // // //       if (!fixedCategory && cat !== "All" && p.category !== cat) {
// // // // // //         return false;
// // // // // //       }

// // // // // //       if (
// // // // // //         term &&
// // // // // //         !`${p.name} ${p.category} ${p.tag ?? ""}`
// // // // // //           .toLowerCase()
// // // // // //           .includes(term)
// // // // // //       ) {
// // // // // //         return false;
// // // // // //       }

// // // // // //       if (p.price < lo || p.price >= hi) return false;
// // // // // //       if (onlyNew && p.tag !== "NEW") return false;

// // // // // //       return true;
// // // // // //     });

// // // // // //     if (sort === "low") {
// // // // // //       list = [...list].sort((a, b) => a.price - b.price);
// // // // // //     }

// // // // // //     if (sort === "high") {
// // // // // //       list = [...list].sort((a, b) => b.price - a.price);
// // // // // //     }

// // // // // //     if (sort === "az") {
// // // // // //       list = [...list].sort((a, b) => a.name.localeCompare(b.name));
// // // // // //     }

// // // // // //     return list;
// // // // // //   }, [q, cat, sort, band, onlyNew, fixedCategory]);

// // // // // //   const visibleResults = results.slice(0, visibleCount);

// // // // // //   const hasFilters =
// // // // // //     q ||
// // // // // //     (!fixedCategory && cat !== "All") ||
// // // // // //     band !== 0 ||
// // // // // //     onlyNew ||
// // // // // //     sort !== "featured";

// // // // // //   function reset() {
// // // // // //     setQ("");
// // // // // //     setCat(fixedCategory ?? "All");
// // // // // //     setSort("featured");
// // // // // //     setBand(0);
// // // // // //     setOnlyNew(false);
// // // // // //     setVisibleCount(INITIAL_VISIBLE_COUNT);
// // // // // //   }

// // // // // //   const select =
// // // // // //     "min-h-12 border border-[#D8C8B7] bg-[#F7F2EA] px-4 text-xs text-[#5A4037] outline-none transition-colors focus:border-[#4B165C]";

// // // // // //   return (
// // // // // //     <div>
// // // // // //       <div className="border-y border-[#E6D9CA] py-6">
// // // // // //         <div className="flex flex-col gap-4 lg:flex-row lg:items-center">
// // // // // //           <label className="relative flex-1">
// // // // // //             <span className="sr-only">Search products</span>

// // // // // //             <Search
// // // // // //               size={18}
// // // // // //               className="absolute left-4 top-1/2 -translate-y-1/2 text-[#9A8061]"
// // // // // //             />

// // // // // //             <input
// // // // // //               type="search"
// // // // // //               value={q}
// // // // // //               onChange={(e) => {
// // // // // //                 setQ(e.target.value);
// // // // // //                 setVisibleCount(INITIAL_VISIBLE_COUNT);
// // // // // //               }}
// // // // // //               placeholder="Search pots, bags, mirrors, candles…"
// // // // // //               className="min-h-12 w-full border border-[#D8C8B7] bg-[#F7F2EA] pl-11 pr-4 text-sm text-[#5A4037] outline-none transition-all placeholder:text-[#98877D] focus:border-[#4B165C] focus:ring-2 focus:ring-[#4B165C]/10"
// // // // // //             />
// // // // // //           </label>

// // // // // //           <div className="flex flex-wrap items-center gap-3">
// // // // // //             <SlidersHorizontal
// // // // // //               size={17}
// // // // // //               className="hidden text-[#9A8061] sm:block"
// // // // // //             />

// // // // // //             <select
// // // // // //               aria-label="Price"
// // // // // //               value={band}
// // // // // //               onChange={(e) => {
// // // // // //                 setBand(Number(e.target.value));
// // // // // //                 setVisibleCount(INITIAL_VISIBLE_COUNT);
// // // // // //               }}
// // // // // //               className={select}
// // // // // //             >
// // // // // //               {PRICE_BANDS.map(([label], i) => (
// // // // // //                 <option key={label} value={i}>
// // // // // //                   {label}
// // // // // //                 </option>
// // // // // //               ))}
// // // // // //             </select>

// // // // // //             <select
// // // // // //               aria-label="Sort"
// // // // // //               value={sort}
// // // // // //               onChange={(e) => {
// // // // // //                 setSort(e.target.value as Sort);
// // // // // //                 setVisibleCount(INITIAL_VISIBLE_COUNT);
// // // // // //               }}
// // // // // //               className={select}
// // // // // //             >
// // // // // //               <option value="featured">Featured</option>
// // // // // //               <option value="low">Price: low to high</option>
// // // // // //               <option value="high">Price: high to low</option>
// // // // // //               <option value="az">Name: A to Z</option>
// // // // // //             </select>

// // // // // //             <button
// // // // // //               type="button"
// // // // // //               aria-pressed={onlyNew}
// // // // // //               onClick={() => {
// // // // // //                 setOnlyNew((v) => !v);
// // // // // //                 setVisibleCount(INITIAL_VISIBLE_COUNT);
// // // // // //               }}
// // // // // //               className={`min-h-12 border px-5 text-[10px] font-semibold tracking-[0.14em] transition-all duration-300 ${
// // // // // //                 onlyNew
// // // // // //                   ? "border-[#4B165C] bg-[#4B165C] text-[#F7F2EA]"
// // // // // //                   : "border-[#D8C8B7] text-[#6D594D] hover:border-[#4B165C] hover:text-[#4B165C]"
// // // // // //               }`}
// // // // // //             >
// // // // // //               NEW IN
// // // // // //             </button>
// // // // // //           </div>
// // // // // //         </div>

// // // // // //         {!fixedCategory && (
// // // // // //           <div className="mt-5 flex flex-wrap gap-2">
// // // // // //             {["All", ...COLLECTIONS.map((c) => c.name)].map((name) => (
// // // // // //               <button
// // // // // //                 key={name}
// // // // // //                 type="button"
// // // // // //                 onClick={() => {
// // // // // //                   setCat(name);
// // // // // //                   setVisibleCount(INITIAL_VISIBLE_COUNT);
// // // // // //                 }}
// // // // // //                 aria-pressed={cat === name}
// // // // // //                 className={`rounded-full border px-4 py-2.5 text-[10px] transition-all duration-300 sm:text-xs ${
// // // // // //                   cat === name
// // // // // //                     ? "border-[#4B165C] bg-[#4B165C] text-[#F7F2EA] shadow-md"
// // // // // //                     : "border-[#CDBBAA] bg-[#F7F2EA]/60 text-[#6D594D] hover:border-[#4B165C] hover:text-[#4B165C]"
// // // // // //                 }`}
// // // // // //               >
// // // // // //                 {name}
// // // // // //               </button>
// // // // // //             ))}
// // // // // //           </div>
// // // // // //         )}
// // // // // //       </div>

// // // // // //       <div className="flex items-center justify-between py-5 text-xs text-[#89766A]">
// // // // // //         <p>
// // // // // //           Showing{" "}
// // // // // //           <span className="font-semibold text-[#4B165C]">
// // // // // //             {visibleResults.length}
// // // // // //           </span>{" "}
// // // // // //           of{" "}
// // // // // //           <span className="font-semibold text-[#4B165C]">
// // // // // //             {results.length}
// // // // // //           </span>{" "}
// // // // // //           lovely {results.length === 1 ? "find" : "finds"}
// // // // // //         </p>

// // // // // //         {hasFilters && (
// // // // // //           <button
// // // // // //             type="button"
// // // // // //             onClick={reset}
// // // // // //             className="flex items-center gap-1.5 text-[#4B165C] underline underline-offset-4"
// // // // // //           >
// // // // // //             <X size={13} />
// // // // // //             Clear filters
// // // // // //           </button>
// // // // // //         )}
// // // // // //       </div>

// // // // // //       {results.length === 0 ? (
// // // // // //         <div className="py-20 text-center">
// // // // // //           <p className="font-serif text-3xl italic text-[#4B165C]">
// // // // // //             Nothing quite like that, yet.
// // // // // //           </p>

// // // // // //           <p className="mt-3 text-sm text-[#89766A]">
// // // // // //             Try another word or clear your filters.
// // // // // //           </p>

// // // // // //           <button
// // // // // //             type="button"
// // // // // //             onClick={reset}
// // // // // //             className="mt-7 border border-[#4B165C] px-7 py-4 text-[10px] font-semibold tracking-[0.15em] text-[#4B165C] hover:bg-[#4B165C] hover:text-[#F7F2EA]"
// // // // // //           >
// // // // // //             CLEAR FILTERS
// // // // // //           </button>
// // // // // //         </div>
// // // // // //       ) : (
// // // // // //         <>
// // // // // //           <div className="grid grid-cols-2 gap-x-3 gap-y-10 sm:gap-x-5 sm:gap-y-14 lg:grid-cols-4">
// // // // // //             {visibleResults.map((p, i) => (
// // // // // //               <Reveal key={p.id} delay={(i % 4) * 90}>
// // // // // //                 <ProductCard
// // // // // //                   product={p}
// // // // // //                   variant="overlay"
// // // // // //                   onAddToBag={onAddToBag}
// // // // // //                   isSaved={saved.includes(p.id)}
// // // // // //                   onToggleSaved={onToggleSaved}
// // // // // //                   go={go}
// // // // // //                 />
// // // // // //               </Reveal>
// // // // // //             ))}
// // // // // //           </div>

// // // // // //           {results.length > visibleCount && (
// // // // // //             <div className="mt-14 flex justify-center">
// // // // // //               <button
// // // // // //                 type="button"
// // // // // //                 onClick={() => setVisibleCount(results.length)}
// // // // // //                 className="group inline-flex items-center gap-3 border border-[#4B165C] px-9 py-4 text-[10px] font-semibold tracking-[0.16em] text-[#4B165C] transition-all duration-300 hover:bg-[#4B165C] hover:text-[#F7F2EA]"
// // // // // //               >
// // // // // //                 SEE MORE
// // // // // //                 <ArrowUpRight
// // // // // //                   size={15}
// // // // // //                   className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
// // // // // //                 />
// // // // // //               </button>
// // // // // //             </div>
// // // // // //           )}
// // // // // //         </>
// // // // // //       )}
// // // // // //     </div>
// // // // // //   );
// // // // // // }

// // // // // // export default function ProductLinePage(props: CommerceProps) {
// // // // // //   return (
// // // // // //     <section className="relative overflow-hidden bg-[#EFE6DC] px-5 pb-24 pt-[100px] sm:px-10 sm:pt-[112px] lg:pb-32">
// // // // // //       <div className="pointer-events-none absolute -right-40 top-24 h-96 w-96 rounded-full border border-[#B99A62]/20" />

// // // // // //       <div className="relative mx-auto max-w-[1500px]">
// // // // // //         {/* Back to Home */}
// // // // // //         <button
// // // // // //           type="button"
// // // // // //           onClick={() => props.go("/")}
// // // // // //           className="group mb-10 inline-flex items-center gap-3 text-[10px] font-semibold tracking-[0.16em] text-[#4B165C] transition-colors duration-300 hover:text-[#9A8061]"
// // // // // //         >
// // // // // //           <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[#B99A62]/50 transition-all duration-300 group-hover:border-[#4B165C] group-hover:bg-[#4B165C] group-hover:text-[#F7F2EA]">
// // // // // //             <ArrowLeft size={15} />
// // // // // //           </span>

// // // // // //           BACK TO HOME
// // // // // //         </button>

// // // // // //         <Eyebrow>THE FULL EDIT</Eyebrow>

// // // // // //         <h1 className="mt-6 font-serif text-5xl leading-[1.05] tracking-[-0.045em] text-[#4B165C] sm:text-6xl lg:text-7xl">
// // // // // //           The Soft Edit
// // // // // //           <br />
// // // // // //           <em className="text-[#9A8061]">Product Line.</em>
// // // // // //         </h1>

// // // // // //         <p className="mt-6 max-w-xl text-sm leading-8 text-[#7A685E] sm:text-base">
// // // // // //           Every piece in the store, in one place. Hover for the details, tap
// // // // // //           the heart to save your favourites.
// // // // // //         </p>

// // // // // //         <div className="mt-12">
// // // // // //           <FilterableGrid {...props} />
// // // // // //         </div>

// // // // // //         <div className="mt-20 flex flex-wrap items-center justify-center gap-4 text-center">
// // // // // //           <span className="h-px w-10 bg-[#B99A62]/70" />

// // // // // //           <p className="font-serif text-lg italic text-[#7D8768]">
// // // // // //             Live beautifully.
// // // // // //           </p>

// // // // // //           <span className="h-px w-10 bg-[#B99A62]/70" />
// // // // // //         </div>

// // // // // //         <div className="mt-6 text-center">
// // // // // //           <button
// // // // // //             type="button"
// // // // // //             onClick={() =>
// // // // // //               props.go("/collection/" + slugify("Pots"))
// // // // // //             }
// // // // // //             className="inline-flex items-center gap-3 text-[10px] font-semibold tracking-[0.16em] text-[#4B165C]"
// // // // // //           >
// // // // // //             BROWSE BY COLLECTION
// // // // // //             <ArrowUpRight size={15} />
// // // // // //           </button>
// // // // // //         </div>
// // // // // //       </div>
// // // // // //     </section>
// // // // // //   );
// // // // // // }
// // // // // import { useEffect, useMemo, useState } from "react";
// // // // // import {
// // // // //   ArrowLeft,
// // // // //   ArrowUpRight,
// // // // //   Search,
// // // // //   SlidersHorizontal,
// // // // //   X,
// // // // // } from "lucide-react";

// // // // // import {
// // // // //   COLLECTIONS,
// // // // //   STORE_PRODUCTS,
// // // // //   slugify,
// // // // // } from "../data/catalog";

// // // // // import {
// // // // //   Eyebrow,
// // // // //   ProductCard,
// // // // //   Reveal,
// // // // //   type CommerceProps,
// // // // // } from "../components/ui";

// // // // // type Sort = "featured" | "low" | "high" | "az";

// // // // // // 6 rows x 4 per row
// // // // // const INITIAL_VISIBLE = 24;

// // // // // const PRICE_BANDS: [string, number, number][] = [
// // // // //   ["Any price", 0, Infinity],
// // // // //   ["Under ₦10,000", 0, 10000],
// // // // //   ["₦10,000 – ₦20,000", 10000, 20000],
// // // // //   ["₦20,000 – ₦40,000", 20000, 40000],
// // // // //   ["Over ₦40,000", 40000, Infinity],
// // // // // ];

// // // // // /** Searchable, filterable, sortable grid. Used by the full product line and every collection page. */
// // // // // export function FilterableGrid({
// // // // //   fixedCategory,
// // // // //   onAddToBag,
// // // // //   saved,
// // // // //   onToggleSaved,
// // // // //   go,
// // // // // }: CommerceProps & { fixedCategory?: string }) {
// // // // //   const [q, setQ] = useState("");
// // // // //   const [cat, setCat] = useState(fixedCategory ?? "All");
// // // // //   const [sort, setSort] = useState<Sort>("featured");
// // // // //   const [band, setBand] = useState(0);
// // // // //   const [onlyNew, setOnlyNew] = useState(false);
// // // // //   const [showAll, setShowAll] = useState(false);

// // // // //   const results = useMemo(() => {
// // // // //     const term = q.trim().toLowerCase();
// // // // //     const [, lo, hi] = PRICE_BANDS[band];

// // // // //     let list = STORE_PRODUCTS.filter((p) => {
// // // // //       if (fixedCategory && p.category !== fixedCategory) return false;
// // // // //       if (!fixedCategory && cat !== "All" && p.category !== cat) return false;

// // // // //       if (
// // // // //         term &&
// // // // //         !`${p.name} ${p.category} ${p.tag ?? ""}`
// // // // //           .toLowerCase()
// // // // //           .includes(term)
// // // // //       ) {
// // // // //         return false;
// // // // //       }

// // // // //       if (p.price < lo || p.price >= hi) return false;
// // // // //       if (onlyNew && p.tag !== "NEW") return false;

// // // // //       return true;
// // // // //     });

// // // // //     if (sort === "low") {
// // // // //       list = [...list].sort((a, b) => a.price - b.price);
// // // // //     }

// // // // //     if (sort === "high") {
// // // // //       list = [...list].sort((a, b) => b.price - a.price);
// // // // //     }

// // // // //     if (sort === "az") {
// // // // //       list = [...list].sort((a, b) => a.name.localeCompare(b.name));
// // // // //     }

// // // // //     return list;
// // // // //   }, [q, cat, sort, band, onlyNew, fixedCategory]);

// // // // //   // Go back to the first 24 whenever the filters change.
// // // // //   useEffect(() => {
// // // // //     setShowAll(false);
// // // // //   }, [q, cat, sort, band, onlyNew, fixedCategory]);

// // // // //   const displayed = showAll ? results : results.slice(0, INITIAL_VISIBLE);
// // // // //   const hiddenCount = results.length - displayed.length;

// // // // //   const hasFilters =
// // // // //     q ||
// // // // //     (!fixedCategory && cat !== "All") ||
// // // // //     band !== 0 ||
// // // // //     onlyNew ||
// // // // //     sort !== "featured";

// // // // //   function reset() {
// // // // //     setQ("");
// // // // //     setCat(fixedCategory ?? "All");
// // // // //     setSort("featured");
// // // // //     setBand(0);
// // // // //     setOnlyNew(false);
// // // // //     setShowAll(false);
// // // // //   }

// // // // //   const select =
// // // // //     "min-h-12 border border-[#D8C8B7] bg-[#F7F2EA] px-4 text-xs text-[#5A4037] outline-none transition-colors focus:border-[#4B165C]";

// // // // //   return (
// // // // //     <div>
// // // // //       <div className="border-y border-[#E6D9CA] py-6">
// // // // //         <div className="flex flex-col gap-4 lg:flex-row lg:items-center">
// // // // //           <label className="relative flex-1">
// // // // //             <span className="sr-only">Search products</span>

// // // // //             <Search
// // // // //               size={18}
// // // // //               className="absolute left-4 top-1/2 -translate-y-1/2 text-[#9A8061]"
// // // // //             />

// // // // //             <input
// // // // //               type="search"
// // // // //               value={q}
// // // // //               onChange={(e) => setQ(e.target.value)}
// // // // //               placeholder="Search pots, bags, mirrors, candles…"
// // // // //               className="min-h-12 w-full border border-[#D8C8B7] bg-[#F7F2EA] pl-11 pr-4 text-sm text-[#5A4037] outline-none transition-all placeholder:text-[#98877D] focus:border-[#4B165C] focus:ring-2 focus:ring-[#4B165C]/10"
// // // // //             />
// // // // //           </label>

// // // // //           <div className="flex flex-wrap items-center gap-3">
// // // // //             <SlidersHorizontal
// // // // //               size={17}
// // // // //               className="hidden text-[#9A8061] sm:block"
// // // // //             />

// // // // //             <select
// // // // //               aria-label="Price"
// // // // //               value={band}
// // // // //               onChange={(e) => setBand(Number(e.target.value))}
// // // // //               className={select}
// // // // //             >
// // // // //               {PRICE_BANDS.map(([label], i) => (
// // // // //                 <option key={label} value={i}>
// // // // //                   {label}
// // // // //                 </option>
// // // // //               ))}
// // // // //             </select>

// // // // //             <select
// // // // //               aria-label="Sort"
// // // // //               value={sort}
// // // // //               onChange={(e) => setSort(e.target.value as Sort)}
// // // // //               className={select}
// // // // //             >
// // // // //               <option value="featured">Featured</option>
// // // // //               <option value="low">Price: low to high</option>
// // // // //               <option value="high">Price: high to low</option>
// // // // //               <option value="az">Name: A to Z</option>
// // // // //             </select>

// // // // //             <button
// // // // //               type="button"
// // // // //               aria-pressed={onlyNew}
// // // // //               onClick={() => setOnlyNew((v) => !v)}
// // // // //               className={`min-h-12 border px-5 text-[10px] font-semibold tracking-[0.14em] transition-all duration-300 ${
// // // // //                 onlyNew
// // // // //                   ? "border-[#4B165C] bg-[#4B165C] text-[#F7F2EA]"
// // // // //                   : "border-[#D8C8B7] text-[#6D594D] hover:border-[#4B165C] hover:text-[#4B165C]"
// // // // //               }`}
// // // // //             >
// // // // //               NEW IN
// // // // //             </button>
// // // // //           </div>
// // // // //         </div>

// // // // //         {!fixedCategory && (
// // // // //           <div className="mt-5 flex flex-wrap gap-2">
// // // // //             {["All", ...COLLECTIONS.map((c) => c.name)].map((name) => (
// // // // //               <button
// // // // //                 key={name}
// // // // //                 type="button"
// // // // //                 onClick={() => setCat(name)}
// // // // //                 aria-pressed={cat === name}
// // // // //                 className={`rounded-full border px-4 py-2.5 text-[10px] transition-all duration-300 sm:text-xs ${
// // // // //                   cat === name
// // // // //                     ? "border-[#4B165C] bg-[#4B165C] text-[#F7F2EA] shadow-md"
// // // // //                     : "border-[#CDBBAA] bg-[#F7F2EA]/60 text-[#6D594D] hover:border-[#4B165C] hover:text-[#4B165C]"
// // // // //                 }`}
// // // // //               >
// // // // //                 {name}
// // // // //               </button>
// // // // //             ))}
// // // // //           </div>
// // // // //         )}
// // // // //       </div>

// // // // //       <div className="flex items-center justify-between py-5 text-xs text-[#89766A]">
// // // // //         <p>
// // // // //           Showing{" "}
// // // // //           <span className="font-semibold text-[#4B165C]">
// // // // //             {displayed.length}
// // // // //           </span>{" "}
// // // // //           of{" "}
// // // // //           <span className="font-semibold text-[#4B165C]">
// // // // //             {results.length}
// // // // //           </span>{" "}
// // // // //           lovely {results.length === 1 ? "find" : "finds"}
// // // // //         </p>

// // // // //         {hasFilters && (
// // // // //           <button
// // // // //             type="button"
// // // // //             onClick={reset}
// // // // //             className="flex items-center gap-1.5 text-[#4B165C] underline underline-offset-4"
// // // // //           >
// // // // //             <X size={13} />
// // // // //             Clear filters
// // // // //           </button>
// // // // //         )}
// // // // //       </div>

// // // // //       {results.length === 0 ? (
// // // // //         <div className="py-20 text-center">
// // // // //           <p className="font-serif text-3xl italic text-[#4B165C]">
// // // // //             Nothing quite like that, yet.
// // // // //           </p>

// // // // //           <p className="mt-3 text-sm text-[#89766A]">
// // // // //             Try another word or clear your filters.
// // // // //           </p>

// // // // //           <button
// // // // //             type="button"
// // // // //             onClick={reset}
// // // // //             className="mt-7 border border-[#4B165C] px-7 py-4 text-[10px] font-semibold tracking-[0.15em] text-[#4B165C] hover:bg-[#4B165C] hover:text-[#F7F2EA]"
// // // // //           >
// // // // //             CLEAR FILTERS
// // // // //           </button>
// // // // //         </div>
// // // // //       ) : (
// // // // //         <>
// // // // //           <div className="grid grid-cols-2 gap-x-3 gap-y-10 sm:gap-x-5 sm:gap-y-14 lg:grid-cols-4">
// // // // //             {displayed.map((p, i) => (
// // // // //               <Reveal key={p.id} delay={(i % 4) * 90}>
// // // // //                 <ProductCard
// // // // //                   product={p}
// // // // //                   variant="overlay"
// // // // //                   onAddToBag={onAddToBag}
// // // // //                   isSaved={saved.includes(p.id)}
// // // // //                   onToggleSaved={onToggleSaved}
// // // // //                   go={go}
// // // // //                 />
// // // // //               </Reveal>
// // // // //             ))}
// // // // //           </div>

// // // // //           {hiddenCount > 0 && (
// // // // //             <div className="mt-14 flex justify-center">
// // // // //               <button
// // // // //                 type="button"
// // // // //                 onClick={() => setShowAll(true)}
// // // // //                 className="group inline-flex items-center gap-4 border border-[#4B165C] px-9 py-4 text-[10px] font-semibold tracking-[0.16em] text-[#4B165C] transition-all duration-300 hover:bg-[#4B165C] hover:text-[#F7F2EA]"
// // // // //               >
// // // // //                 SEE MORE ({hiddenCount})
// // // // //                 <ArrowUpRight
// // // // //                   size={15}
// // // // //                   className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
// // // // //                 />
// // // // //               </button>
// // // // //             </div>
// // // // //           )}
// // // // //         </>
// // // // //       )}
// // // // //     </div>
// // // // //   );
// // // // // }

// // // // // export default function ProductLinePage(props: CommerceProps) {
// // // // //   return (
// // // // //     <section className="relative overflow-hidden bg-[#EFE6DC] px-5 pb-24 pt-36 sm:px-10 sm:pt-44 lg:pb-32">
// // // // //       {/*
// // // // //         Keeps the purple header solid at all times on this page (like the serum page),
// // // // //         instead of turning transparent until the visitor scrolls.
// // // // //         It only applies while this page is on screen.
// // // // //       */}
// // // // //       <style>{`
// // // // //         body > header.fixed {
// // // // //           background-color: rgba(48, 35, 47, 0.97) !important;
// // // // //           border-bottom-color: rgba(217, 190, 139, 0.4) !important;
// // // // //           -webkit-backdrop-filter: blur(24px) !important;
// // // // //           backdrop-filter: blur(24px) !important;
// // // // //         }
// // // // //       `}</style>

// // // // //       <div className="pointer-events-none absolute -right-40 top-24 h-96 w-96 rounded-full border border-[#B99A62]/20" />

// // // // //       <div className="relative mx-auto max-w-[1500px]">

// // // // //         {/* Back to Home */}
// // // // //         <button
// // // // //           type="button"
// // // // //           onClick={() => props.go("/")}
// // // // //           className="group mb-10 inline-flex items-center gap-3 text-[10px] font-semibold tracking-[0.16em] text-[#4B165C] transition-colors duration-300 hover:text-[#9A8061]"
// // // // //         >
// // // // //           <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[#B99A62]/50 transition-all duration-300 group-hover:border-[#4B165C] group-hover:bg-[#4B165C] group-hover:text-[#F7F2EA]">
// // // // //             <ArrowLeft size={15} />
// // // // //           </span>

// // // // //           BACK TO HOME
// // // // //         </button>

// // // // //         <Eyebrow>THE FULL EDIT</Eyebrow>

// // // // //         <h1 className="mt-6 font-serif text-5xl leading-[1.05] tracking-[-0.045em] text-[#4B165C] sm:text-6xl lg:text-7xl">
// // // // //           The Soft Edit
// // // // //           <br />
// // // // //           <em className="text-[#9A8061]">Product Line.</em>
// // // // //         </h1>

// // // // //         <p className="mt-6 max-w-xl text-sm leading-8 text-[#7A685E] sm:text-base">
// // // // //           Every piece in the store, in one place. Hover for the details, tap
// // // // //           the heart to save your favourites.
// // // // //         </p>

// // // // //         <div className="mt-12">
// // // // //           <FilterableGrid {...props} />
// // // // //         </div>

// // // // //         <div className="mt-20 flex flex-wrap items-center justify-center gap-4 text-center">
// // // // //           <span className="h-px w-10 bg-[#B99A62]/70" />

// // // // //           <p className="font-serif text-lg italic text-[#7D8768]">
// // // // //             Live beautifully.
// // // // //           </p>

// // // // //           <span className="h-px w-10 bg-[#B99A62]/70" />
// // // // //         </div>

// // // // //         <div className="mt-6 text-center">
// // // // //           <button
// // // // //             type="button"
// // // // //             onClick={() =>
// // // // //               props.go("/collection/" + slugify("Pots"))
// // // // //             }
// // // // //             className="inline-flex items-center gap-3 text-[10px] font-semibold tracking-[0.16em] text-[#4B165C]"
// // // // //           >
// // // // //             BROWSE BY COLLECTION
// // // // //             <ArrowUpRight size={15} />
// // // // //           </button>
// // // // //         </div>
// // // // //       </div>
// // // // //     </section>
// // // // //   );
// // // // // }

// // // // import { useEffect, useMemo, useState } from "react";
// // // // import {
// // // //   ArrowLeft,
// // // //   ArrowUpRight,
// // // //   Search,
// // // //   SlidersHorizontal,
// // // //   X,
// // // // } from "lucide-react";

// // // // import {
// // // //   COLLECTIONS,
// // // //   STORE_PRODUCTS,
// // // //   slugify,
// // // //   type StoreProduct,
// // // // } from "../data/catalog";

// // // // import {
// // // //   Eyebrow,
// // // //   ProductCard,
// // // //   Reveal,
// // // //   type CommerceProps,
// // // // } from "../components/ui";

// // // // /* -------------------------------------------------------------------------- */
// // // // /*  AVAILABILITY                                                              */
// // // // /* -------------------------------------------------------------------------- */

// // // // /**
// // // //  * A product is "available" when it has a name, a photo and is in stock.
// // // //  * Anything else (blank rows, missing photos, sold-out items) is hidden from the
// // // //  * product line, so customers only ever see items they can actually order.
// // // //  * To sell something out, set its stock to 0 in data/catalog.ts.
// // // //  */
// // // // export function isAvailable(p: StoreProduct) {
// // // //   return Boolean(p.name && p.name.trim()) && Boolean(p.image) && p.stock > 0;
// // // // }

// // // // const AVAILABLE_PRODUCTS = STORE_PRODUCTS.filter(isAvailable);

// // // // /* -------------------------------------------------------------------------- */
// // // // /*  CLASSES                                                                   */
// // // // /*  The catalogue categories are too broad (most items sit under              */
// // // // /*  "Self-care Basics"), so the product line groups items into these          */
// // // // /*  classes by product name instead.                                          */
// // // // /* -------------------------------------------------------------------------- */

// // // // type ShopClass = { key: string; name: string; blurb: string };

// // // // /** Display order of the classes on the page. */
// // // // const SHOP_CLASSES: ShopClass[] = [
// // // //   {
// // // //     key: "skin",
// // // //     name: "Skincare",
// // // //     blurb: "Masks, toners, cleansers, serums and creams for a softer glow.",
// // // //   },
// // // //   {
// // // //     key: "body",
// // // //     name: "Bath & Body",
// // // //     blurb: "Washes, scrubs, foot care and everyday bath rituals.",
// // // //   },
// // // //   {
// // // //     key: "hair",
// // // //     name: "Hair Care & Accessories",
// // // //     blurb: "Bonnets, combs, oils and the little things that keep hair happy.",
// // // //   },
// // // //   {
// // // //     key: "makeup",
// // // //     name: "Makeup & Lashes",
// // // //     blurb: "Glosses, lashes, liners and finishing touches.",
// // // //   },
// // // //   {
// // // //     key: "candles",
// // // //     name: "Candles",
// // // //     blurb: "Light the mood, slow the evening.",
// // // //   },
// // // //   {
// // // //     key: "fragrance",
// // // //     name: "Home Fragrance & Diffusers",
// // // //     blurb: "Room sprays, diffusers, oils and incense for a home that smells like you.",
// // // //   },
// // // //   {
// // // //     key: "home",
// // // //     name: "Home, Decor & Accessories",
// // // //     blurb: "Little details, lived in beautifully.",
// // // //   },
// // // //   {
// // // //     key: "tea",
// // // //     name: "Tea, Coffee & Treats",
// // // //     blurb: "A warm cup for the slow moments.",
// // // //   },
// // // //   {
// // // //     key: "books",
// // // //     name: "Books & Journals",
// // // //     blurb: "A little inspiration for a softer everyday.",
// // // //   },
// // // // ];

// // // // /** First matching rule wins, so the order matters. Anything unmatched goes to "home". */
// // // // const CLASS_RULES: [string, RegExp][] = [
// // // //   ["candles", /candle|flickering flame|aroma di rogito|bougie|calabash/i],
// // // //   ["tea", /\b(tea|coffee|frappe|sweetener|mokate|twinings|loyd)\b/i],
// // // //   ["books", /\b(journal|book|sketch)\b/i],
// // // //   [
// // // //     "makeup",
// // // //     /lip ?gloss|glassy gloss|\bgloss\b|eyeliner|eyelash|lashes|press-on|nails|setting spray|makeup spray|blossomakeup/i,
// // // //   ],
// // // //   ["body", /hair & body fragrance/i],
// // // //   ["skin", /facial towel|makeup remover/i],
// // // //   [
// // // //     "fragrance",
// // // //     /fragranc|diffuser|room spray|air freshener|incense|fragrant disc|essential oil|lime oil|perfume oil|aroma/i,
// // // //   ],
// // // //   [
// // // //     "hair",
// // // //     /\bhair\b|bonnet|comb\b|brush|keratin|argan|olive oil|headband/i,
// // // //   ],
// // // //   ["body", /dr\.? ?teal|urea repair|oil gel/i],
// // // //   [
// // // //     "body",
// // // //     /body|foot|socks|toes|hand balm|deodorant|bath|soap|razor|towel|cottonelle|scrub|crystals/i,
// // // //   ],
// // // //   [
// // // //     "skin",
// // // //     /mask|toner|serum|cleanser|cleansing balm|cream|creame|moisturi[sz]er|sunscreen|sun protection|\bsun\b|pore pad|\bpad\b|pimple|facial|lip treatment|ceramide|jelly|collagen|niacinamide|azelaic|kojic|vitamin c|eucerin|la ?roche|auva|\banua\b|joseon|\bboj\b|medicube|\btila\b/i,
// // // //   ],
// // // // ];

// // // // function classKeyOf(p: StoreProduct): string {
// // // //   const name = p.name.trim();
// // // //   for (const [key, re] of CLASS_RULES) {
// // // //     if (re.test(name)) return key;
// // // //   }
// // // //   return "home";
// // // // }

// // // // const CLASS_BY_ID = new Map<number, string>(
// // // //   AVAILABLE_PRODUCTS.map((p) => [p.id, classKeyOf(p)]),
// // // // );

// // // // const CLASS_NAME: Record<string, string> = Object.fromEntries(
// // // //   SHOP_CLASSES.map((c) => [c.key, c.name]),
// // // // );

// // // // /* -------------------------------------------------------------------------- */
// // // // /*  SHARED BITS                                                               */
// // // // /* -------------------------------------------------------------------------- */

// // // // type Sort = "featured" | "low" | "high" | "az";

// // // // // 6 rows x 4 per row (used by the single-category grid)
// // // // const INITIAL_VISIBLE = 24;

// // // // // Items shown per class before "See all" (2 rows of 4 on desktop)
// // // // const PER_CLASS_VISIBLE = 8;

// // // // const PRICE_BANDS: [string, number, number][] = [
// // // //   ["Any price", 0, Infinity],
// // // //   ["Under ₦10,000", 0, 10000],
// // // //   ["₦10,000 – ₦20,000", 10000, 20000],
// // // //   ["₦20,000 – ₦40,000", 20000, 40000],
// // // //   ["Over ₦40,000", 40000, Infinity],
// // // // ];

// // // // const SELECT_CLASS =
// // // //   "min-h-12 border border-[#D8C8B7] bg-[#F7F2EA] px-4 text-xs text-[#5A4037] outline-none transition-colors focus:border-[#4B165C]";

// // // // const GRID_CLASS =
// // // //   "grid grid-cols-2 gap-x-3 gap-y-10 sm:gap-x-5 sm:gap-y-14 lg:grid-cols-4";

// // // // function sortList(list: StoreProduct[], sort: Sort) {
// // // //   if (sort === "low") return [...list].sort((a, b) => a.price - b.price);
// // // //   if (sort === "high") return [...list].sort((a, b) => b.price - a.price);
// // // //   if (sort === "az") return [...list].sort((a, b) => a.name.localeCompare(b.name));
// // // //   return list;
// // // // }

// // // // /* -------------------------------------------------------------------------- */
// // // // /*  FilterableGrid — flat grid, used by every collection page                 */
// // // // /* -------------------------------------------------------------------------- */

// // // // /** Searchable, filterable, sortable grid. Used by every collection page. */
// // // // export function FilterableGrid({
// // // //   fixedCategory,
// // // //   onAddToBag,
// // // //   saved,
// // // //   onToggleSaved,
// // // //   go,
// // // // }: CommerceProps & { fixedCategory?: string }) {
// // // //   const [q, setQ] = useState("");
// // // //   const [cat, setCat] = useState(fixedCategory ?? "All");
// // // //   const [sort, setSort] = useState<Sort>("featured");
// // // //   const [band, setBand] = useState(0);
// // // //   const [onlyNew, setOnlyNew] = useState(false);
// // // //   const [showAll, setShowAll] = useState(false);

// // // //   const results = useMemo(() => {
// // // //     const term = q.trim().toLowerCase();
// // // //     const [, lo, hi] = PRICE_BANDS[band];

// // // //     const list = AVAILABLE_PRODUCTS.filter((p) => {
// // // //       if (fixedCategory && p.category !== fixedCategory) return false;
// // // //       if (!fixedCategory && cat !== "All" && p.category !== cat) return false;

// // // //       if (
// // // //         term &&
// // // //         !`${p.name} ${p.category} ${p.tag ?? ""}`.toLowerCase().includes(term)
// // // //       ) {
// // // //         return false;
// // // //       }

// // // //       if (p.price < lo || p.price >= hi) return false;
// // // //       if (onlyNew && p.tag !== "NEW") return false;

// // // //       return true;
// // // //     });

// // // //     return sortList(list, sort);
// // // //   }, [q, cat, sort, band, onlyNew, fixedCategory]);

// // // //   // Go back to the first 24 whenever the filters change.
// // // //   useEffect(() => {
// // // //     setShowAll(false);
// // // //   }, [q, cat, sort, band, onlyNew, fixedCategory]);

// // // //   const displayed = showAll ? results : results.slice(0, INITIAL_VISIBLE);
// // // //   const hiddenCount = results.length - displayed.length;

// // // //   const hasFilters =
// // // //     q ||
// // // //     (!fixedCategory && cat !== "All") ||
// // // //     band !== 0 ||
// // // //     onlyNew ||
// // // //     sort !== "featured";

// // // //   function reset() {
// // // //     setQ("");
// // // //     setCat(fixedCategory ?? "All");
// // // //     setSort("featured");
// // // //     setBand(0);
// // // //     setOnlyNew(false);
// // // //     setShowAll(false);
// // // //   }

// // // //   return (
// // // //     <div>
// // // //       <div className="border-y border-[#E6D9CA] py-6">
// // // //         <div className="flex flex-col gap-4 lg:flex-row lg:items-center">
// // // //           <label className="relative flex-1">
// // // //             <span className="sr-only">Search products</span>

// // // //             <Search
// // // //               size={18}
// // // //               className="absolute left-4 top-1/2 -translate-y-1/2 text-[#9A8061]"
// // // //             />

// // // //             <input
// // // //               type="search"
// // // //               value={q}
// // // //               onChange={(e) => setQ(e.target.value)}
// // // //               placeholder="Search skincare, candles, hair, fragrance…"
// // // //               className="min-h-12 w-full border border-[#D8C8B7] bg-[#F7F2EA] pl-11 pr-4 text-sm text-[#5A4037] outline-none transition-all placeholder:text-[#98877D] focus:border-[#4B165C] focus:ring-2 focus:ring-[#4B165C]/10"
// // // //             />
// // // //           </label>

// // // //           <div className="flex flex-wrap items-center gap-3">
// // // //             <SlidersHorizontal
// // // //               size={17}
// // // //               className="hidden text-[#9A8061] sm:block"
// // // //             />

// // // //             <select
// // // //               aria-label="Price"
// // // //               value={band}
// // // //               onChange={(e) => setBand(Number(e.target.value))}
// // // //               className={SELECT_CLASS}
// // // //             >
// // // //               {PRICE_BANDS.map(([label], i) => (
// // // //                 <option key={label} value={i}>
// // // //                   {label}
// // // //                 </option>
// // // //               ))}
// // // //             </select>

// // // //             <select
// // // //               aria-label="Sort"
// // // //               value={sort}
// // // //               onChange={(e) => setSort(e.target.value as Sort)}
// // // //               className={SELECT_CLASS}
// // // //             >
// // // //               <option value="featured">Featured</option>
// // // //               <option value="low">Price: low to high</option>
// // // //               <option value="high">Price: high to low</option>
// // // //               <option value="az">Name: A to Z</option>
// // // //             </select>

// // // //             <button
// // // //               type="button"
// // // //               aria-pressed={onlyNew}
// // // //               onClick={() => setOnlyNew((v) => !v)}
// // // //               className={`min-h-12 border px-5 text-[10px] font-semibold tracking-[0.14em] transition-all duration-300 ${
// // // //                 onlyNew
// // // //                   ? "border-[#4B165C] bg-[#4B165C] text-[#F7F2EA]"
// // // //                   : "border-[#D8C8B7] text-[#6D594D] hover:border-[#4B165C] hover:text-[#4B165C]"
// // // //               }`}
// // // //             >
// // // //               NEW IN
// // // //             </button>
// // // //           </div>
// // // //         </div>

// // // //         {!fixedCategory && (
// // // //           <div className="mt-5 flex flex-wrap gap-2">
// // // //             {["All", ...COLLECTIONS.map((c) => c.name)].map((name) => (
// // // //               <button
// // // //                 key={name}
// // // //                 type="button"
// // // //                 onClick={() => setCat(name)}
// // // //                 aria-pressed={cat === name}
// // // //                 className={`rounded-full border px-4 py-2.5 text-[10px] transition-all duration-300 sm:text-xs ${
// // // //                   cat === name
// // // //                     ? "border-[#4B165C] bg-[#4B165C] text-[#F7F2EA] shadow-md"
// // // //                     : "border-[#CDBBAA] bg-[#F7F2EA]/60 text-[#6D594D] hover:border-[#4B165C] hover:text-[#4B165C]"
// // // //                 }`}
// // // //               >
// // // //                 {name}
// // // //               </button>
// // // //             ))}
// // // //           </div>
// // // //         )}
// // // //       </div>

// // // //       <div className="flex items-center justify-between py-5 text-xs text-[#89766A]">
// // // //         <p>
// // // //           Showing{" "}
// // // //           <span className="font-semibold text-[#4B165C]">
// // // //             {displayed.length}
// // // //           </span>{" "}
// // // //           of{" "}
// // // //           <span className="font-semibold text-[#4B165C]">
// // // //             {results.length}
// // // //           </span>{" "}
// // // //           lovely {results.length === 1 ? "find" : "finds"}
// // // //         </p>

// // // //         {hasFilters && (
// // // //           <button
// // // //             type="button"
// // // //             onClick={reset}
// // // //             className="flex items-center gap-1.5 text-[#4B165C] underline underline-offset-4"
// // // //           >
// // // //             <X size={13} />
// // // //             Clear filters
// // // //           </button>
// // // //         )}
// // // //       </div>

// // // //       {results.length === 0 ? (
// // // //         <div className="py-20 text-center">
// // // //           <p className="font-serif text-3xl italic text-[#4B165C]">
// // // //             Nothing quite like that, yet.
// // // //           </p>

// // // //           <p className="mt-3 text-sm text-[#89766A]">
// // // //             Try another word or clear your filters.
// // // //           </p>

// // // //           <button
// // // //             type="button"
// // // //             onClick={reset}
// // // //             className="mt-7 border border-[#4B165C] px-7 py-4 text-[10px] font-semibold tracking-[0.15em] text-[#4B165C] hover:bg-[#4B165C] hover:text-[#F7F2EA]"
// // // //           >
// // // //             CLEAR FILTERS
// // // //           </button>
// // // //         </div>
// // // //       ) : (
// // // //         <>
// // // //           <div className={GRID_CLASS}>
// // // //             {displayed.map((p, i) => (
// // // //               <Reveal key={p.id} delay={(i % 4) * 90}>
// // // //                 <ProductCard
// // // //                   product={p}
// // // //                   variant="overlay"
// // // //                   onAddToBag={onAddToBag}
// // // //                   isSaved={saved.includes(p.id)}
// // // //                   onToggleSaved={onToggleSaved}
// // // //                   go={go}
// // // //                 />
// // // //               </Reveal>
// // // //             ))}
// // // //           </div>

// // // //           {hiddenCount > 0 && (
// // // //             <div className="mt-14 flex justify-center">
// // // //               <button
// // // //                 type="button"
// // // //                 onClick={() => setShowAll(true)}
// // // //                 className="group inline-flex items-center gap-4 border border-[#4B165C] px-9 py-4 text-[10px] font-semibold tracking-[0.16em] text-[#4B165C] transition-all duration-300 hover:bg-[#4B165C] hover:text-[#F7F2EA]"
// // // //               >
// // // //                 SEE MORE ({hiddenCount})
// // // //                 <ArrowUpRight
// // // //                   size={15}
// // // //                   className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
// // // //                 />
// // // //               </button>
// // // //             </div>
// // // //           )}
// // // //         </>
// // // //       )}
// // // //     </div>
// // // //   );
// // // // }

// // // // /* -------------------------------------------------------------------------- */
// // // // /*  ClassifiedProductLine — the full product line, arranged in classes        */
// // // // /* -------------------------------------------------------------------------- */

// // // // function ClassifiedProductLine({
// // // //   onAddToBag,
// // // //   saved,
// // // //   onToggleSaved,
// // // //   go,
// // // // }: CommerceProps) {
// // // //   const [q, setQ] = useState("");
// // // //   const [activeClass, setActiveClass] = useState("All");
// // // //   const [sort, setSort] = useState<Sort>("featured");
// // // //   const [band, setBand] = useState(0);
// // // //   const [onlyNew, setOnlyNew] = useState(false);
// // // //   const [expanded, setExpanded] = useState<string[]>([]);

// // // //   // Available items that match the search, price and "new in" filters.
// // // //   const filtered = useMemo(() => {
// // // //     const term = q.trim().toLowerCase();
// // // //     const [, lo, hi] = PRICE_BANDS[band];

// // // //     return AVAILABLE_PRODUCTS.filter((p) => {
// // // //       if (
// // // //         term &&
// // // //         !`${p.name} ${p.category} ${p.tag ?? ""} ${
// // // //           CLASS_NAME[CLASS_BY_ID.get(p.id) ?? "home"]
// // // //         }`
// // // //           .toLowerCase()
// // // //           .includes(term)
// // // //       ) {
// // // //         return false;
// // // //       }

// // // //       if (p.price < lo || p.price >= hi) return false;
// // // //       if (onlyNew && p.tag !== "NEW") return false;

// // // //       return true;
// // // //     });
// // // //   }, [q, band, onlyNew]);

// // // //   // One section per class, each sorted on its own.
// // // //   const sections = useMemo(
// // // //     () =>
// // // //       SHOP_CLASSES.map((c) => ({
// // // //         ...c,
// // // //         items: sortList(
// // // //           filtered.filter((p) => CLASS_BY_ID.get(p.id) === c.key),
// // // //           sort,
// // // //         ),
// // // //       })).filter((s) => s.items.length > 0),
// // // //     [filtered, sort],
// // // //   );

// // // //   const total = sections.reduce((sum, s) => sum + s.items.length, 0);

// // // //   // If the chosen class has no results any more, fall back to showing everything.
// // // //   const classIsEmpty =
// // // //     activeClass !== "All" && !sections.some((s) => s.key === activeClass);

// // // //   useEffect(() => {
// // // //     if (classIsEmpty) setActiveClass("All");
// // // //   }, [classIsEmpty]);

// // // //   const visibleSections =
// // // //     activeClass === "All"
// // // //       ? sections
// // // //       : sections.filter((s) => s.key === activeClass);

// // // //   const hasFilters =
// // // //     q !== "" ||
// // // //     activeClass !== "All" ||
// // // //     band !== 0 ||
// // // //     onlyNew ||
// // // //     sort !== "featured";

// // // //   function reset() {
// // // //     setQ("");
// // // //     setActiveClass("All");
// // // //     setSort("featured");
// // // //     setBand(0);
// // // //     setOnlyNew(false);
// // // //     setExpanded([]);
// // // //   }

// // // //   function toggleExpanded(key: string) {
// // // //     setExpanded((current) =>
// // // //       current.includes(key)
// // // //         ? current.filter((k) => k !== key)
// // // //         : [...current, key],
// // // //     );
// // // //   }

// // // //   const chipClass = (active: boolean) =>
// // // //     `shrink-0 rounded-full border px-4 py-2.5 text-[10px] transition-all duration-300 sm:text-xs ${
// // // //       active
// // // //         ? "border-[#4B165C] bg-[#4B165C] text-[#F7F2EA] shadow-md"
// // // //         : "border-[#CDBBAA] bg-[#F7F2EA]/80 text-[#6D594D] hover:border-[#4B165C] hover:text-[#4B165C]"
// // // //     }`;

// // // //   return (
// // // //     <div>
// // // //       {/* SEARCH + FILTERS */}
// // // //       <div className="border-t border-[#E6D9CA] py-6">
// // // //         <div className="flex flex-col gap-4 lg:flex-row lg:items-center">
// // // //           <label className="relative flex-1">
// // // //             <span className="sr-only">Search products</span>

// // // //             <Search
// // // //               size={18}
// // // //               className="absolute left-4 top-1/2 -translate-y-1/2 text-[#9A8061]"
// // // //             />

// // // //             <input
// // // //               type="search"
// // // //               value={q}
// // // //               onChange={(e) => setQ(e.target.value)}
// // // //               placeholder="Search skincare, candles, hair, fragrance…"
// // // //               className="min-h-12 w-full border border-[#D8C8B7] bg-[#F7F2EA] pl-11 pr-4 text-sm text-[#5A4037] outline-none transition-all placeholder:text-[#98877D] focus:border-[#4B165C] focus:ring-2 focus:ring-[#4B165C]/10"
// // // //             />
// // // //           </label>

// // // //           <div className="flex flex-wrap items-center gap-3">
// // // //             <SlidersHorizontal
// // // //               size={17}
// // // //               className="hidden text-[#9A8061] sm:block"
// // // //             />

// // // //             <select
// // // //               aria-label="Price"
// // // //               value={band}
// // // //               onChange={(e) => setBand(Number(e.target.value))}
// // // //               className={SELECT_CLASS}
// // // //             >
// // // //               {PRICE_BANDS.map(([label], i) => (
// // // //                 <option key={label} value={i}>
// // // //                   {label}
// // // //                 </option>
// // // //               ))}
// // // //             </select>

// // // //             <select
// // // //               aria-label="Sort"
// // // //               value={sort}
// // // //               onChange={(e) => setSort(e.target.value as Sort)}
// // // //               className={SELECT_CLASS}
// // // //             >
// // // //               <option value="featured">Featured</option>
// // // //               <option value="low">Price: low to high</option>
// // // //               <option value="high">Price: high to low</option>
// // // //               <option value="az">Name: A to Z</option>
// // // //             </select>

// // // //             <button
// // // //               type="button"
// // // //               aria-pressed={onlyNew}
// // // //               onClick={() => setOnlyNew((v) => !v)}
// // // //               className={`min-h-12 border px-5 text-[10px] font-semibold tracking-[0.14em] transition-all duration-300 ${
// // // //                 onlyNew
// // // //                   ? "border-[#4B165C] bg-[#4B165C] text-[#F7F2EA]"
// // // //                   : "border-[#D8C8B7] text-[#6D594D] hover:border-[#4B165C] hover:text-[#4B165C]"
// // // //               }`}
// // // //             >
// // // //               NEW IN
// // // //             </button>
// // // //           </div>
// // // //         </div>
// // // //       </div>

// // // //       {/* CLASS CHIPS (stay under the header while scrolling) */}
// // // //       <div className="sticky top-[76px] z-30 -mx-5 border-y border-[#E6D9CA] bg-[#EFE6DC]/95 px-5 py-3 backdrop-blur-md sm:top-[94px] sm:-mx-10 sm:px-10 lg:top-[108px]">
// // // //         <div
// // // //           className="flex gap-2 overflow-x-auto pb-1"
// // // //           style={{ scrollbarWidth: "none" }}
// // // //         >
// // // //           <button
// // // //             type="button"
// // // //             onClick={() => setActiveClass("All")}
// // // //             aria-pressed={activeClass === "All"}
// // // //             className={chipClass(activeClass === "All")}
// // // //           >
// // // //             All ({total})
// // // //           </button>

// // // //           {sections.map((s) => (
// // // //             <button
// // // //               key={s.key}
// // // //               type="button"
// // // //               onClick={() => setActiveClass(s.key)}
// // // //               aria-pressed={activeClass === s.key}
// // // //               className={chipClass(activeClass === s.key)}
// // // //             >
// // // //               {s.name} ({s.items.length})
// // // //             </button>
// // // //           ))}
// // // //         </div>
// // // //       </div>

// // // //       <div className="flex items-center justify-between py-5 text-xs text-[#89766A]">
// // // //         <p>
// // // //           <span className="font-semibold text-[#4B165C]">{total}</span> lovely{" "}
// // // //           {total === 1 ? "find" : "finds"} in{" "}
// // // //           <span className="font-semibold text-[#4B165C]">
// // // //             {visibleSections.length}
// // // //           </span>{" "}
// // // //           {visibleSections.length === 1 ? "collection" : "collections"}
// // // //         </p>

// // // //         {hasFilters && (
// // // //           <button
// // // //             type="button"
// // // //             onClick={reset}
// // // //             className="flex items-center gap-1.5 text-[#4B165C] underline underline-offset-4"
// // // //           >
// // // //             <X size={13} />
// // // //             Clear filters
// // // //           </button>
// // // //         )}
// // // //       </div>

// // // //       {/* SECTIONS */}
// // // //       {total === 0 ? (
// // // //         <div className="py-20 text-center">
// // // //           <p className="font-serif text-3xl italic text-[#4B165C]">
// // // //             Nothing quite like that, yet.
// // // //           </p>

// // // //           <p className="mt-3 text-sm text-[#89766A]">
// // // //             Try another word or clear your filters.
// // // //           </p>

// // // //           <button
// // // //             type="button"
// // // //             onClick={reset}
// // // //             className="mt-7 border border-[#4B165C] px-7 py-4 text-[10px] font-semibold tracking-[0.15em] text-[#4B165C] hover:bg-[#4B165C] hover:text-[#F7F2EA]"
// // // //           >
// // // //             CLEAR FILTERS
// // // //           </button>
// // // //         </div>
// // // //       ) : (
// // // //         <div className="space-y-20 sm:space-y-28">
// // // //           {visibleSections.map((section, sectionIndex) => {
// // // //             // A single chosen class always shows everything in it.
// // // //             const showEverything =
// // // //               activeClass !== "All" || expanded.includes(section.key);

// // // //             const shown = showEverything
// // // //               ? section.items
// // // //               : section.items.slice(0, PER_CLASS_VISIBLE);

// // // //             const hidden = section.items.length - shown.length;

// // // //             return (
// // // //               <section
// // // //                 key={section.key}
// // // //                 id={`class-${section.key}`}
// // // //                 aria-labelledby={`class-title-${section.key}`}
// // // //                 className="scroll-mt-52"
// // // //               >
// // // //                 <Reveal direction="none">
// // // //                   <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
// // // //                     <div className="max-w-2xl">
// // // //                       <p className="text-[9px] font-medium tracking-[0.24em] text-[#7D8768] sm:text-[10px]">
// // // //                         {String(sectionIndex + 1).padStart(2, "0")} —{" "}
// // // //                         {section.items.length}{" "}
// // // //                         {section.items.length === 1 ? "PIECE" : "PIECES"}
// // // //                       </p>

// // // //                       <h2
// // // //                         id={`class-title-${section.key}`}
// // // //                         className="mt-3 font-serif text-3xl leading-[1.1] tracking-[-0.04em] text-[#4B165C] sm:text-4xl"
// // // //                       >
// // // //                         {section.name}
// // // //                       </h2>

// // // //                       <p className="mt-3 text-sm leading-7 text-[#7A685E]">
// // // //                         {section.blurb}
// // // //                       </p>
// // // //                     </div>

// // // //                     {activeClass === "All" &&
// // // //                       section.items.length > PER_CLASS_VISIBLE && (
// // // //                         <button
// // // //                           type="button"
// // // //                           onClick={() => toggleExpanded(section.key)}
// // // //                           className="group inline-flex items-center gap-3 self-start border-b border-[#B99A62] pb-2 text-[10px] font-semibold tracking-[0.17em] text-[#4B165C] transition-colors hover:text-[#7D8768] sm:self-auto"
// // // //                         >
// // // //                           {showEverything
// // // //                             ? "SHOW LESS"
// // // //                             : `SEE ALL ${section.items.length}`}
// // // //                           <ArrowUpRight
// // // //                             size={15}
// // // //                             className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
// // // //                           />
// // // //                         </button>
// // // //                       )}
// // // //                   </div>
// // // //                 </Reveal>

// // // //                 <div className="mb-8 mt-6 h-px w-full bg-gradient-to-r from-[#B99A62]/70 via-[#D8C8B7] to-transparent sm:mb-10" />

// // // //                 <div className={GRID_CLASS}>
// // // //                   {shown.map((p, i) => (
// // // //                     <Reveal key={p.id} delay={(i % 4) * 90}>
// // // //                       <ProductCard
// // // //                         product={p}
// // // //                         variant="overlay"
// // // //                         onAddToBag={onAddToBag}
// // // //                         isSaved={saved.includes(p.id)}
// // // //                         onToggleSaved={onToggleSaved}
// // // //                         go={go}
// // // //                       />
// // // //                     </Reveal>
// // // //                   ))}
// // // //                 </div>

// // // //                 {hidden > 0 && (
// // // //                   <div className="mt-12 flex justify-center">
// // // //                     <button
// // // //                       type="button"
// // // //                       onClick={() => toggleExpanded(section.key)}
// // // //                       className="group inline-flex items-center gap-4 border border-[#4B165C] px-9 py-4 text-[10px] font-semibold tracking-[0.16em] text-[#4B165C] transition-all duration-300 hover:bg-[#4B165C] hover:text-[#F7F2EA]"
// // // //                     >
// // // //                       SEE ALL {section.name.toUpperCase()} ({hidden} MORE)
// // // //                       <ArrowUpRight
// // // //                         size={15}
// // // //                         className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
// // // //                       />
// // // //                     </button>
// // // //                   </div>
// // // //                 )}
// // // //               </section>
// // // //             );
// // // //           })}
// // // //         </div>
// // // //       )}
// // // //     </div>
// // // //   );
// // // // }

// // // // /* -------------------------------------------------------------------------- */
// // // // /*  PAGE                                                                      */
// // // // /* -------------------------------------------------------------------------- */

// // // // export default function ProductLinePage(props: CommerceProps) {
// // // //   return (
// // // //     <section className="relative overflow-x-clip bg-[#EFE6DC] px-5 pb-24 pt-36 sm:px-10 sm:pt-44 lg:pb-32">
// // // //       <div className="pointer-events-none absolute -right-40 top-24 h-96 w-96 rounded-full border border-[#B99A62]/20" />

// // // //       <div className="relative mx-auto max-w-[1500px]">
// // // //         {/* Back to Home */}
// // // //         <button
// // // //           type="button"
// // // //           onClick={() => props.go("/")}
// // // //           className="group mb-10 inline-flex items-center gap-3 text-[10px] font-semibold tracking-[0.16em] text-[#4B165C] transition-colors duration-300 hover:text-[#9A8061]"
// // // //         >
// // // //           <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[#B99A62]/50 transition-all duration-300 group-hover:border-[#4B165C] group-hover:bg-[#4B165C] group-hover:text-[#F7F2EA]">
// // // //             <ArrowLeft size={15} />
// // // //           </span>

// // // //           BACK TO HOME
// // // //         </button>

// // // //         <Eyebrow>THE FULL EDIT</Eyebrow>

// // // //         <h1 className="mt-6 font-serif text-5xl leading-[1.05] tracking-[-0.045em] text-[#4B165C] sm:text-6xl lg:text-7xl">
// // // //           The Soft Edit
// // // //           <br />
// // // //           <em className="text-[#9A8061]">Product Line.</em>
// // // //         </h1>

// // // //         <p className="mt-6 max-w-xl text-sm leading-8 text-[#7A685E] sm:text-base">
// // // //           Everything that is available right now, arranged by collection.
// // // //           Hover for the details, tap the heart to save your favourites.
// // // //         </p>

// // // //         <div className="mt-12">
// // // //           <ClassifiedProductLine {...props} />
// // // //         </div>

// // // //         <div className="mt-20 flex flex-wrap items-center justify-center gap-4 text-center">
// // // //           <span className="h-px w-10 bg-[#B99A62]/70" />

// // // //           <p className="font-serif text-lg italic text-[#7D8768]">
// // // //             Live beautifully.
// // // //           </p>

// // // //           <span className="h-px w-10 bg-[#B99A62]/70" />
// // // //         </div>

// // // //         <div className="mt-6 text-center">
// // // //           <button
// // // //             type="button"
// // // //             onClick={() => props.go("/collection/" + slugify("Pots"))}
// // // //             className="inline-flex items-center gap-3 text-[10px] font-semibold tracking-[0.16em] text-[#4B165C]"
// // // //           >
// // // //             BROWSE BY COLLECTION
// // // //             <ArrowUpRight size={15} />
// // // //           </button>
// // // //         </div>
// // // //       </div>
// // // //     </section>
// // // //   );
// // // // }
// // // import { useEffect, useMemo, useState } from "react";
// // // import {
// // //   ArrowLeft,
// // //   ArrowUpRight,
// // //   Search,
// // //   SlidersHorizontal,
// // //   X,
// // // } from "lucide-react";

// // // import {
// // //   COLLECTIONS,
// // //   STORE_PRODUCTS,
// // //   slugify,
// // //   type StoreProduct,
// // // } from "../data/catalog";

// // // import {
// // //   Eyebrow,
// // //   ProductCard,
// // //   Reveal,
// // //   type CommerceProps,
// // // } from "../components/ui";

// // // /* -------------------------------------------------------------------------- */
// // // /*  AVAILABILITY                                                              */
// // // /* -------------------------------------------------------------------------- */

// // // /**
// // //  * A product is "available" when it has a name, a photo and is in stock.
// // //  * Anything else (blank rows, missing photos, sold-out items) is hidden from the
// // //  * product line, so customers only ever see items they can actually order.
// // //  * To sell something out, set its stock to 0 in data/catalog.ts.
// // //  */
// // // export function isAvailable(p: StoreProduct) {
// // //   return Boolean(p.name && p.name.trim()) && Boolean(p.image) && p.stock > 0;
// // // }

// // // const AVAILABLE_PRODUCTS = STORE_PRODUCTS.filter(isAvailable);

// // // /* -------------------------------------------------------------------------- */
// // // /*  CLASSES                                                                   */
// // // /*  The catalogue categories are too broad (most items sit under              */
// // // /*  "Self-care Basics"), so the product line groups items into these          */
// // // /*  classes by product name instead.                                          */
// // // /* -------------------------------------------------------------------------- */

// // // type ShopClass = { key: string; name: string; blurb: string };

// // // /** Display order of the classes on the page. */
// // // const SHOP_CLASSES: ShopClass[] = [
// // //   {
// // //     key: "skin",
// // //     name: "Skincare",
// // //     blurb: "Masks, toners, cleansers, serums and creams for a softer glow.",
// // //   },
// // //   {
// // //     key: "body",
// // //     name: "Bath & Body",
// // //     blurb: "Washes, scrubs, foot care and everyday bath rituals.",
// // //   },
// // //   {
// // //     key: "hair",
// // //     name: "Hair Care & Accessories",
// // //     blurb: "Bonnets, combs, oils and the little things that keep hair happy.",
// // //   },
// // //   {
// // //     key: "makeup",
// // //     name: "Makeup & Lashes",
// // //     blurb: "Glosses, lashes, liners and finishing touches.",
// // //   },
// // //   {
// // //     key: "candles",
// // //     name: "Candles",
// // //     blurb: "Light the mood, slow the evening.",
// // //   },
// // //   {
// // //     key: "fragrance",
// // //     name: "Home Fragrance & Diffusers",
// // //     blurb: "Room sprays, diffusers, oils and incense for a home that smells like you.",
// // //   },
// // //   {
// // //     key: "home",
// // //     name: "Home, Decor & Accessories",
// // //     blurb: "Little details, lived in beautifully.",
// // //   },
// // //   {
// // //     key: "tea",
// // //     name: "Tea, Coffee & Treats",
// // //     blurb: "A warm cup for the slow moments.",
// // //   },
// // //   {
// // //     key: "books",
// // //     name: "Books & Journals",
// // //     blurb: "A little inspiration for a softer everyday.",
// // //   },
// // // ];

// // // /** First matching rule wins, so the order matters. Anything unmatched goes to "home". */
// // // const CLASS_RULES: [string, RegExp][] = [
// // //   ["candles", /candle|flickering flame|aroma di rogito|bougie|calabash/i],
// // //   ["tea", /\b(tea|coffee|frappe|sweetener|mokate|twinings|loyd)\b/i],
// // //   ["books", /\b(journal|book|sketch)\b/i],
// // //   [
// // //     "makeup",
// // //     /lip ?gloss|glassy gloss|\bgloss\b|eyeliner|eyelash|lashes|press-on|nails|setting spray|makeup spray|blossomakeup/i,
// // //   ],
// // //   ["body", /hair & body fragrance/i],
// // //   ["skin", /facial towel|makeup remover/i],
// // //   [
// // //     "fragrance",
// // //     /fragranc|diffuser|room spray|air freshener|incense|fragrant disc|essential oil|lime oil|perfume oil|aroma/i,
// // //   ],
// // //   [
// // //     "hair",
// // //     /\bhair\b|bonnet|comb\b|brush|keratin|argan|olive oil|headband/i,
// // //   ],
// // //   ["body", /dr\.? ?teal|urea repair|oil gel/i],
// // //   [
// // //     "body",
// // //     /body|foot|socks|toes|hand balm|deodorant|bath|soap|razor|towel|cottonelle|scrub|crystals/i,
// // //   ],
// // //   [
// // //     "skin",
// // //     /mask|toner|serum|cleanser|cleansing balm|cream|creame|moisturi[sz]er|sunscreen|sun protection|\bsun\b|pore pad|\bpad\b|pimple|facial|lip treatment|ceramide|jelly|collagen|niacinamide|azelaic|kojic|vitamin c|eucerin|la ?roche|auva|\banua\b|joseon|\bboj\b|medicube|\btila\b/i,
// // //   ],
// // // ];

// // // function classKeyOf(p: StoreProduct): string {
// // //   const name = p.name.trim();
// // //   for (const [key, re] of CLASS_RULES) {
// // //     if (re.test(name)) return key;
// // //   }
// // //   return "home";
// // // }

// // // /**
// // //  * Header category pages (/product-line/<slug>). Each one shows every available
// // //  * product from the listed classes. Unknown slugs show the full product line.
// // //  */
// // // const GROUPS: Record<
// // //   string,
// // //   { eyebrow: string; title: string; italic: string; blurb: string; classes: string[] }
// // // > = {
// // //   skincare: {
// // //     eyebrow: "SHOP SKINCARE",
// // //     title: "Skincare",
// // //     italic: "Collection.",
// // //     blurb: "Every skincare piece that is available right now: masks, toners, cleansers, serums, creams and sun care.",
// // //     classes: ["skin"],
// // //   },
// // //   "home-decor": {
// // //     eyebrow: "SHOP HOME & DECOR",
// // //     title: "Home & Decor",
// // //     italic: "Collection.",
// // //     blurb: "Everything for a softer home: decor, candles, diffusers and the little details in between.",
// // //     classes: ["home", "candles", "fragrance"],
// // //   },
// // //   books: {
// // //     eyebrow: "SHOP BOOKS",
// // //     title: "Books &",
// // //     italic: "Journals.",
// // //     blurb: "Books and journals for slow mornings and quiet evenings.",
// // //     classes: ["books"],
// // //   },
// // // };

// // // const CLASS_BY_ID = new Map<number, string>(
// // //   AVAILABLE_PRODUCTS.map((p) => [p.id, classKeyOf(p)]),
// // // );

// // // const CLASS_NAME: Record<string, string> = Object.fromEntries(
// // //   SHOP_CLASSES.map((c) => [c.key, c.name]),
// // // );

// // // /* -------------------------------------------------------------------------- */
// // // /*  SHARED BITS                                                               */
// // // /* -------------------------------------------------------------------------- */

// // // type Sort = "featured" | "low" | "high" | "az";

// // // // 6 rows x 4 per row (used by the single-category grid)
// // // const INITIAL_VISIBLE = 24;

// // // // Items shown per class before "See all" (2 rows of 4 on desktop)
// // // const PER_CLASS_VISIBLE = 8;

// // // const PRICE_BANDS: [string, number, number][] = [
// // //   ["Any price", 0, Infinity],
// // //   ["Under ₦10,000", 0, 10000],
// // //   ["₦10,000 – ₦20,000", 10000, 20000],
// // //   ["₦20,000 – ₦40,000", 20000, 40000],
// // //   ["Over ₦40,000", 40000, Infinity],
// // // ];

// // // const SELECT_CLASS =
// // //   "min-h-12 border border-[#D8C8B7] bg-[#F7F2EA] px-4 text-xs text-[#5A4037] outline-none transition-colors focus:border-[#4B165C]";

// // // const GRID_CLASS =
// // //   "grid grid-cols-2 gap-x-3 gap-y-10 sm:gap-x-5 sm:gap-y-14 lg:grid-cols-4";

// // // function sortList(list: StoreProduct[], sort: Sort) {
// // //   if (sort === "low") return [...list].sort((a, b) => a.price - b.price);
// // //   if (sort === "high") return [...list].sort((a, b) => b.price - a.price);
// // //   if (sort === "az") return [...list].sort((a, b) => a.name.localeCompare(b.name));
// // //   return list;
// // // }

// // // /* -------------------------------------------------------------------------- */
// // // /*  FilterableGrid — flat grid, used by every collection page                 */
// // // /* -------------------------------------------------------------------------- */

// // // /** Searchable, filterable, sortable grid. Used by every collection page. */
// // // export function FilterableGrid({
// // //   fixedCategory,
// // //   onAddToBag,
// // //   saved,
// // //   onToggleSaved,
// // //   go,
// // // }: CommerceProps & { fixedCategory?: string }) {
// // //   const [q, setQ] = useState("");
// // //   const [cat, setCat] = useState(fixedCategory ?? "All");
// // //   const [sort, setSort] = useState<Sort>("featured");
// // //   const [band, setBand] = useState(0);
// // //   const [onlyNew, setOnlyNew] = useState(false);
// // //   const [showAll, setShowAll] = useState(false);

// // //   const results = useMemo(() => {
// // //     const term = q.trim().toLowerCase();
// // //     const [, lo, hi] = PRICE_BANDS[band];

// // //     const list = AVAILABLE_PRODUCTS.filter((p) => {
// // //       if (fixedCategory && p.category !== fixedCategory) return false;
// // //       if (!fixedCategory && cat !== "All" && p.category !== cat) return false;

// // //       if (
// // //         term &&
// // //         !`${p.name} ${p.category} ${p.tag ?? ""}`.toLowerCase().includes(term)
// // //       ) {
// // //         return false;
// // //       }

// // //       if (p.price < lo || p.price >= hi) return false;
// // //       if (onlyNew && p.tag !== "NEW") return false;

// // //       return true;
// // //     });

// // //     return sortList(list, sort);
// // //   }, [q, cat, sort, band, onlyNew, fixedCategory]);

// // //   // Go back to the first 24 whenever the filters change.
// // //   useEffect(() => {
// // //     setShowAll(false);
// // //   }, [q, cat, sort, band, onlyNew, fixedCategory]);

// // //   const displayed = showAll ? results : results.slice(0, INITIAL_VISIBLE);
// // //   const hiddenCount = results.length - displayed.length;

// // //   const hasFilters =
// // //     q ||
// // //     (!fixedCategory && cat !== "All") ||
// // //     band !== 0 ||
// // //     onlyNew ||
// // //     sort !== "featured";

// // //   function reset() {
// // //     setQ("");
// // //     setCat(fixedCategory ?? "All");
// // //     setSort("featured");
// // //     setBand(0);
// // //     setOnlyNew(false);
// // //     setShowAll(false);
// // //   }

// // //   return (
// // //     <div>
// // //       <div className="border-y border-[#E6D9CA] py-6">
// // //         <div className="flex flex-col gap-4 lg:flex-row lg:items-center">
// // //           <label className="relative flex-1">
// // //             <span className="sr-only">Search products</span>

// // //             <Search
// // //               size={18}
// // //               className="absolute left-4 top-1/2 -translate-y-1/2 text-[#9A8061]"
// // //             />

// // //             <input
// // //               type="search"
// // //               value={q}
// // //               onChange={(e) => setQ(e.target.value)}
// // //               placeholder="Search skincare, candles, hair, fragrance…"
// // //               className="min-h-12 w-full border border-[#D8C8B7] bg-[#F7F2EA] pl-11 pr-4 text-sm text-[#5A4037] outline-none transition-all placeholder:text-[#98877D] focus:border-[#4B165C] focus:ring-2 focus:ring-[#4B165C]/10"
// // //             />
// // //           </label>

// // //           <div className="flex flex-wrap items-center gap-3">
// // //             <SlidersHorizontal
// // //               size={17}
// // //               className="hidden text-[#9A8061] sm:block"
// // //             />

// // //             <select
// // //               aria-label="Price"
// // //               value={band}
// // //               onChange={(e) => setBand(Number(e.target.value))}
// // //               className={SELECT_CLASS}
// // //             >
// // //               {PRICE_BANDS.map(([label], i) => (
// // //                 <option key={label} value={i}>
// // //                   {label}
// // //                 </option>
// // //               ))}
// // //             </select>

// // //             <select
// // //               aria-label="Sort"
// // //               value={sort}
// // //               onChange={(e) => setSort(e.target.value as Sort)}
// // //               className={SELECT_CLASS}
// // //             >
// // //               <option value="featured">Featured</option>
// // //               <option value="low">Price: low to high</option>
// // //               <option value="high">Price: high to low</option>
// // //               <option value="az">Name: A to Z</option>
// // //             </select>

// // //             <button
// // //               type="button"
// // //               aria-pressed={onlyNew}
// // //               onClick={() => setOnlyNew((v) => !v)}
// // //               className={`min-h-12 border px-5 text-[10px] font-semibold tracking-[0.14em] transition-all duration-300 ${
// // //                 onlyNew
// // //                   ? "border-[#4B165C] bg-[#4B165C] text-[#F7F2EA]"
// // //                   : "border-[#D8C8B7] text-[#6D594D] hover:border-[#4B165C] hover:text-[#4B165C]"
// // //               }`}
// // //             >
// // //               NEW IN
// // //             </button>
// // //           </div>
// // //         </div>

// // //         {!fixedCategory && (
// // //           <div className="mt-5 flex flex-wrap gap-2">
// // //             {["All", ...COLLECTIONS.map((c) => c.name)].map((name) => (
// // //               <button
// // //                 key={name}
// // //                 type="button"
// // //                 onClick={() => setCat(name)}
// // //                 aria-pressed={cat === name}
// // //                 className={`rounded-full border px-4 py-2.5 text-[10px] transition-all duration-300 sm:text-xs ${
// // //                   cat === name
// // //                     ? "border-[#4B165C] bg-[#4B165C] text-[#F7F2EA] shadow-md"
// // //                     : "border-[#CDBBAA] bg-[#F7F2EA]/60 text-[#6D594D] hover:border-[#4B165C] hover:text-[#4B165C]"
// // //                 }`}
// // //               >
// // //                 {name}
// // //               </button>
// // //             ))}
// // //           </div>
// // //         )}
// // //       </div>

// // //       <div className="flex items-center justify-between py-5 text-xs text-[#89766A]">
// // //         <p>
// // //           Showing{" "}
// // //           <span className="font-semibold text-[#4B165C]">
// // //             {displayed.length}
// // //           </span>{" "}
// // //           of{" "}
// // //           <span className="font-semibold text-[#4B165C]">
// // //             {results.length}
// // //           </span>{" "}
// // //           lovely {results.length === 1 ? "find" : "finds"}
// // //         </p>

// // //         {hasFilters && (
// // //           <button
// // //             type="button"
// // //             onClick={reset}
// // //             className="flex items-center gap-1.5 text-[#4B165C] underline underline-offset-4"
// // //           >
// // //             <X size={13} />
// // //             Clear filters
// // //           </button>
// // //         )}
// // //       </div>

// // //       {results.length === 0 ? (
// // //         <div className="py-20 text-center">
// // //           <p className="font-serif text-3xl italic text-[#4B165C]">
// // //             Nothing quite like that, yet.
// // //           </p>

// // //           <p className="mt-3 text-sm text-[#89766A]">
// // //             Try another word or clear your filters.
// // //           </p>

// // //           <button
// // //             type="button"
// // //             onClick={reset}
// // //             className="mt-7 border border-[#4B165C] px-7 py-4 text-[10px] font-semibold tracking-[0.15em] text-[#4B165C] hover:bg-[#4B165C] hover:text-[#F7F2EA]"
// // //           >
// // //             CLEAR FILTERS
// // //           </button>
// // //         </div>
// // //       ) : (
// // //         <>
// // //           <div className={GRID_CLASS}>
// // //             {displayed.map((p, i) => (
// // //               <Reveal key={p.id} delay={(i % 4) * 90}>
// // //                 <ProductCard
// // //                   product={p}
// // //                   variant="overlay"
// // //                   onAddToBag={onAddToBag}
// // //                   isSaved={saved.includes(p.id)}
// // //                   onToggleSaved={onToggleSaved}
// // //                   go={go}
// // //                 />
// // //               </Reveal>
// // //             ))}
// // //           </div>

// // //           {hiddenCount > 0 && (
// // //             <div className="mt-14 flex justify-center">
// // //               <button
// // //                 type="button"
// // //                 onClick={() => setShowAll(true)}
// // //                 className="group inline-flex items-center gap-4 border border-[#4B165C] px-9 py-4 text-[10px] font-semibold tracking-[0.16em] text-[#4B165C] transition-all duration-300 hover:bg-[#4B165C] hover:text-[#F7F2EA]"
// // //               >
// // //                 SEE MORE ({hiddenCount})
// // //                 <ArrowUpRight
// // //                   size={15}
// // //                   className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
// // //                 />
// // //               </button>
// // //             </div>
// // //           )}
// // //         </>
// // //       )}
// // //     </div>
// // //   );
// // // }

// // // /* -------------------------------------------------------------------------- */
// // // /*  ClassifiedProductLine — the full product line, arranged in classes        */
// // // /* -------------------------------------------------------------------------- */

// // // function ClassifiedProductLine({
// // //   onAddToBag,
// // //   saved,
// // //   onToggleSaved,
// // //   go,
// // //   classes,
// // // }: CommerceProps & { classes?: string[] }) {
// // //   const [q, setQ] = useState("");
// // //   const [activeClass, setActiveClass] = useState("All");
// // //   const [sort, setSort] = useState<Sort>("featured");
// // //   const [band, setBand] = useState(0);
// // //   const [onlyNew, setOnlyNew] = useState(false);
// // //   const [expanded, setExpanded] = useState<string[]>([]);

// // //   // Available items that match the search, price and "new in" filters.
// // //   const filtered = useMemo(() => {
// // //     const term = q.trim().toLowerCase();
// // //     const [, lo, hi] = PRICE_BANDS[band];

// // //     return AVAILABLE_PRODUCTS.filter((p) => {
// // //       if (classes && !classes.includes(CLASS_BY_ID.get(p.id) ?? "home")) {
// // //         return false;
// // //       }

// // //       if (
// // //         term &&
// // //         !`${p.name} ${p.category} ${p.tag ?? ""} ${
// // //           CLASS_NAME[CLASS_BY_ID.get(p.id) ?? "home"]
// // //         }`
// // //           .toLowerCase()
// // //           .includes(term)
// // //       ) {
// // //         return false;
// // //       }

// // //       if (p.price < lo || p.price >= hi) return false;
// // //       if (onlyNew && p.tag !== "NEW") return false;

// // //       return true;
// // //     });
// // //   }, [q, band, onlyNew, classes]);

// // //   // One section per class, each sorted on its own.
// // //   const sections = useMemo(
// // //     () =>
// // //       SHOP_CLASSES.map((c) => ({
// // //         ...c,
// // //         items: sortList(
// // //           filtered.filter((p) => CLASS_BY_ID.get(p.id) === c.key),
// // //           sort,
// // //         ),
// // //       })).filter((s) => s.items.length > 0),
// // //     [filtered, sort],
// // //   );

// // //   const total = sections.reduce((sum, s) => sum + s.items.length, 0);

// // //   // If the chosen class has no results any more, fall back to showing everything.
// // //   const classIsEmpty =
// // //     activeClass !== "All" && !sections.some((s) => s.key === activeClass);

// // //   useEffect(() => {
// // //     if (classIsEmpty) setActiveClass("All");
// // //   }, [classIsEmpty]);

// // //   const visibleSections =
// // //     activeClass === "All"
// // //       ? sections
// // //       : sections.filter((s) => s.key === activeClass);

// // //   const hasFilters =
// // //     q !== "" ||
// // //     activeClass !== "All" ||
// // //     band !== 0 ||
// // //     onlyNew ||
// // //     sort !== "featured";

// // //   function reset() {
// // //     setQ("");
// // //     setActiveClass("All");
// // //     setSort("featured");
// // //     setBand(0);
// // //     setOnlyNew(false);
// // //     setExpanded([]);
// // //   }

// // //   function toggleExpanded(key: string) {
// // //     setExpanded((current) =>
// // //       current.includes(key)
// // //         ? current.filter((k) => k !== key)
// // //         : [...current, key],
// // //     );
// // //   }

// // //   const chipClass = (active: boolean) =>
// // //     `shrink-0 rounded-full border px-4 py-2.5 text-[10px] transition-all duration-300 sm:text-xs ${
// // //       active
// // //         ? "border-[#4B165C] bg-[#4B165C] text-[#F7F2EA] shadow-md"
// // //         : "border-[#CDBBAA] bg-[#F7F2EA]/80 text-[#6D594D] hover:border-[#4B165C] hover:text-[#4B165C]"
// // //     }`;

// // //   return (
// // //     <div>
// // //       {/* SEARCH + FILTERS */}
// // //       <div className="border-t border-[#E6D9CA] py-6">
// // //         <div className="flex flex-col gap-4 lg:flex-row lg:items-center">
// // //           <label className="relative flex-1">
// // //             <span className="sr-only">Search products</span>

// // //             <Search
// // //               size={18}
// // //               className="absolute left-4 top-1/2 -translate-y-1/2 text-[#9A8061]"
// // //             />

// // //             <input
// // //               type="search"
// // //               value={q}
// // //               onChange={(e) => setQ(e.target.value)}
// // //               placeholder="Search skincare, candles, hair, fragrance…"
// // //               className="min-h-12 w-full border border-[#D8C8B7] bg-[#F7F2EA] pl-11 pr-4 text-sm text-[#5A4037] outline-none transition-all placeholder:text-[#98877D] focus:border-[#4B165C] focus:ring-2 focus:ring-[#4B165C]/10"
// // //             />
// // //           </label>

// // //           <div className="flex flex-wrap items-center gap-3">
// // //             <SlidersHorizontal
// // //               size={17}
// // //               className="hidden text-[#9A8061] sm:block"
// // //             />

// // //             <select
// // //               aria-label="Price"
// // //               value={band}
// // //               onChange={(e) => setBand(Number(e.target.value))}
// // //               className={SELECT_CLASS}
// // //             >
// // //               {PRICE_BANDS.map(([label], i) => (
// // //                 <option key={label} value={i}>
// // //                   {label}
// // //                 </option>
// // //               ))}
// // //             </select>

// // //             <select
// // //               aria-label="Sort"
// // //               value={sort}
// // //               onChange={(e) => setSort(e.target.value as Sort)}
// // //               className={SELECT_CLASS}
// // //             >
// // //               <option value="featured">Featured</option>
// // //               <option value="low">Price: low to high</option>
// // //               <option value="high">Price: high to low</option>
// // //               <option value="az">Name: A to Z</option>
// // //             </select>

// // //             <button
// // //               type="button"
// // //               aria-pressed={onlyNew}
// // //               onClick={() => setOnlyNew((v) => !v)}
// // //               className={`min-h-12 border px-5 text-[10px] font-semibold tracking-[0.14em] transition-all duration-300 ${
// // //                 onlyNew
// // //                   ? "border-[#4B165C] bg-[#4B165C] text-[#F7F2EA]"
// // //                   : "border-[#D8C8B7] text-[#6D594D] hover:border-[#4B165C] hover:text-[#4B165C]"
// // //               }`}
// // //             >
// // //               NEW IN
// // //             </button>
// // //           </div>
// // //         </div>
// // //       </div>

// // //       {/* CLASS CHIPS (stay under the header while scrolling) */}
// // //       {(!classes || classes.length > 1) && (
// // //       <div className="sticky top-[76px] z-30 -mx-5 border-y border-[#E6D9CA] bg-[#EFE6DC]/95 px-5 py-3 backdrop-blur-md sm:top-[94px] sm:-mx-10 sm:px-10 lg:top-[108px]">
// // //         <div
// // //           className="flex gap-2 overflow-x-auto pb-1"
// // //           style={{ scrollbarWidth: "none" }}
// // //         >
// // //           <button
// // //             type="button"
// // //             onClick={() => setActiveClass("All")}
// // //             aria-pressed={activeClass === "All"}
// // //             className={chipClass(activeClass === "All")}
// // //           >
// // //             All ({total})
// // //           </button>

// // //           {sections.map((s) => (
// // //             <button
// // //               key={s.key}
// // //               type="button"
// // //               onClick={() => setActiveClass(s.key)}
// // //               aria-pressed={activeClass === s.key}
// // //               className={chipClass(activeClass === s.key)}
// // //             >
// // //               {s.name} ({s.items.length})
// // //             </button>
// // //           ))}
// // //         </div>
// // //       </div>
// // //       )}

// // //       <div className="flex items-center justify-between py-5 text-xs text-[#89766A]">
// // //         <p>
// // //           <span className="font-semibold text-[#4B165C]">{total}</span> lovely{" "}
// // //           {total === 1 ? "find" : "finds"} in{" "}
// // //           <span className="font-semibold text-[#4B165C]">
// // //             {visibleSections.length}
// // //           </span>{" "}
// // //           {visibleSections.length === 1 ? "collection" : "collections"}
// // //         </p>

// // //         {hasFilters && (
// // //           <button
// // //             type="button"
// // //             onClick={reset}
// // //             className="flex items-center gap-1.5 text-[#4B165C] underline underline-offset-4"
// // //           >
// // //             <X size={13} />
// // //             Clear filters
// // //           </button>
// // //         )}
// // //       </div>

// // //       {/* SECTIONS */}
// // //       {total === 0 ? (
// // //         <div className="py-20 text-center">
// // //           <p className="font-serif text-3xl italic text-[#4B165C]">
// // //             Nothing quite like that, yet.
// // //           </p>

// // //           <p className="mt-3 text-sm text-[#89766A]">
// // //             Try another word or clear your filters.
// // //           </p>

// // //           <button
// // //             type="button"
// // //             onClick={reset}
// // //             className="mt-7 border border-[#4B165C] px-7 py-4 text-[10px] font-semibold tracking-[0.15em] text-[#4B165C] hover:bg-[#4B165C] hover:text-[#F7F2EA]"
// // //           >
// // //             CLEAR FILTERS
// // //           </button>
// // //         </div>
// // //       ) : (
// // //         <div className="space-y-20 sm:space-y-28">
// // //           {visibleSections.map((section, sectionIndex) => {
// // //             // Category pages and a single chosen class always show everything.
// // //             const showEverything =
// // //               Boolean(classes) ||
// // //               activeClass !== "All" ||
// // //               expanded.includes(section.key);

// // //             const shown = showEverything
// // //               ? section.items
// // //               : section.items.slice(0, PER_CLASS_VISIBLE);

// // //             const hidden = section.items.length - shown.length;

// // //             return (
// // //               <section
// // //                 key={section.key}
// // //                 id={`class-${section.key}`}
// // //                 aria-labelledby={`class-title-${section.key}`}
// // //                 className="scroll-mt-52"
// // //               >
// // //                 <Reveal direction="none">
// // //                   <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
// // //                     <div className="max-w-2xl">
// // //                       <p className="text-[9px] font-medium tracking-[0.24em] text-[#7D8768] sm:text-[10px]">
// // //                         {String(sectionIndex + 1).padStart(2, "0")} —{" "}
// // //                         {section.items.length}{" "}
// // //                         {section.items.length === 1 ? "PIECE" : "PIECES"}
// // //                       </p>

// // //                       <h2
// // //                         id={`class-title-${section.key}`}
// // //                         className="mt-3 font-serif text-3xl leading-[1.1] tracking-[-0.04em] text-[#4B165C] sm:text-4xl"
// // //                       >
// // //                         {section.name}
// // //                       </h2>

// // //                       <p className="mt-3 text-sm leading-7 text-[#7A685E]">
// // //                         {section.blurb}
// // //                       </p>
// // //                     </div>

// // //                     {!classes &&
// // //                       activeClass === "All" &&
// // //                       section.items.length > PER_CLASS_VISIBLE && (
// // //                         <button
// // //                           type="button"
// // //                           onClick={() => toggleExpanded(section.key)}
// // //                           className="group inline-flex items-center gap-3 self-start border-b border-[#B99A62] pb-2 text-[10px] font-semibold tracking-[0.17em] text-[#4B165C] transition-colors hover:text-[#7D8768] sm:self-auto"
// // //                         >
// // //                           {showEverything
// // //                             ? "SHOW LESS"
// // //                             : `SEE ALL ${section.items.length}`}
// // //                           <ArrowUpRight
// // //                             size={15}
// // //                             className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
// // //                           />
// // //                         </button>
// // //                       )}
// // //                   </div>
// // //                 </Reveal>

// // //                 <div className="mb-8 mt-6 h-px w-full bg-gradient-to-r from-[#B99A62]/70 via-[#D8C8B7] to-transparent sm:mb-10" />

// // //                 <div className={GRID_CLASS}>
// // //                   {shown.map((p, i) => (
// // //                     <Reveal key={p.id} delay={(i % 4) * 90}>
// // //                       <ProductCard
// // //                         product={p}
// // //                         variant="overlay"
// // //                         onAddToBag={onAddToBag}
// // //                         isSaved={saved.includes(p.id)}
// // //                         onToggleSaved={onToggleSaved}
// // //                         go={go}
// // //                       />
// // //                     </Reveal>
// // //                   ))}
// // //                 </div>

// // //                 {hidden > 0 && (
// // //                   <div className="mt-12 flex justify-center">
// // //                     <button
// // //                       type="button"
// // //                       onClick={() => toggleExpanded(section.key)}
// // //                       className="group inline-flex items-center gap-4 border border-[#4B165C] px-9 py-4 text-[10px] font-semibold tracking-[0.16em] text-[#4B165C] transition-all duration-300 hover:bg-[#4B165C] hover:text-[#F7F2EA]"
// // //                     >
// // //                       SEE ALL {section.name.toUpperCase()} ({hidden} MORE)
// // //                       <ArrowUpRight
// // //                         size={15}
// // //                         className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
// // //                       />
// // //                     </button>
// // //                   </div>
// // //                 )}
// // //               </section>
// // //             );
// // //           })}
// // //         </div>
// // //       )}
// // //     </div>
// // //   );
// // // }

// // // /* -------------------------------------------------------------------------- */
// // // /*  PAGE                                                                      */
// // // /* -------------------------------------------------------------------------- */

// // // export default function ProductLinePage({
// // //   group,
// // //   ...props
// // // }: CommerceProps & { group?: string }) {
// // //   const info = group ? GROUPS[group] : undefined;

// // //   return (
// // //     <section className="relative overflow-x-clip bg-[#EFE6DC] px-5 pb-24 pt-36 sm:px-10 sm:pt-44 lg:pb-32">
// // //       <div className="pointer-events-none absolute -right-40 top-24 h-96 w-96 rounded-full border border-[#B99A62]/20" />

// // //       <div className="relative mx-auto max-w-[1500px]">
// // //         {/* Back to Home */}
// // //         <button
// // //           type="button"
// // //           onClick={() => props.go("/")}
// // //           className="group mb-10 inline-flex items-center gap-3 text-[10px] font-semibold tracking-[0.16em] text-[#4B165C] transition-colors duration-300 hover:text-[#9A8061]"
// // //         >
// // //           <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[#B99A62]/50 transition-all duration-300 group-hover:border-[#4B165C] group-hover:bg-[#4B165C] group-hover:text-[#F7F2EA]">
// // //             <ArrowLeft size={15} />
// // //           </span>

// // //           BACK TO HOME
// // //         </button>

// // //         <Eyebrow>{info ? info.eyebrow : "THE FULL EDIT"}</Eyebrow>

// // //         <h1 className="mt-6 font-serif text-5xl leading-[1.05] tracking-[-0.045em] text-[#4B165C] sm:text-6xl lg:text-7xl">
// // //           {info ? info.title : "The Soft Edit"}
// // //           <br />
// // //           <em className="text-[#9A8061]">
// // //             {info ? info.italic : "Product Line."}
// // //           </em>
// // //         </h1>

// // //         <p className="mt-6 max-w-xl text-sm leading-8 text-[#7A685E] sm:text-base">
// // //           {info
// // //             ? info.blurb
// // //             : "Everything that is available right now, arranged by collection. Hover for the details, tap the heart to save your favourites."}
// // //         </p>

// // //         <div className="mt-12">
// // //           <ClassifiedProductLine {...props} classes={info?.classes} />
// // //         </div>

// // //         <div className="mt-20 flex flex-wrap items-center justify-center gap-4 text-center">
// // //           <span className="h-px w-10 bg-[#B99A62]/70" />

// // //           <p className="font-serif text-lg italic text-[#7D8768]">
// // //             Live beautifully.
// // //           </p>

// // //           <span className="h-px w-10 bg-[#B99A62]/70" />
// // //         </div>

// // //         <div className="mt-6 text-center">
// // //           <button
// // //             type="button"
// // //             onClick={() =>
// // //               props.go(info ? "/product-line" : "/collection/" + slugify("Pots"))
// // //             }
// // //             className="inline-flex items-center gap-3 text-[10px] font-semibold tracking-[0.16em] text-[#4B165C]"
// // //           >
// // //             {info ? "VIEW THE FULL PRODUCT LINE" : "BROWSE BY COLLECTION"}
// // //             <ArrowUpRight size={15} />
// // //           </button>
// // //         </div>
// // //       </div>
// // //     </section>
// // //   );
// // // }
// // import { useEffect, useMemo, useState } from "react";
// // import {
// //   ArrowLeft,
// //   ArrowUpRight,
// //   Search,
// //   SlidersHorizontal,
// //   X,
// // } from "lucide-react";

// // import {
// //   COLLECTIONS,
// //   STORE_PRODUCTS,
// //   slugify,
// //   type StoreProduct,
// // } from "../data/catalog";

// // import {
// //   Eyebrow,
// //   ProductCard,
// //   Reveal,
// //   type CommerceProps,
// // } from "../components/ui";

// // /* -------------------------------------------------------------------------- */
// // /*  AVAILABILITY                                                              */
// // /* -------------------------------------------------------------------------- */

// // /**
// //  * A product is "available" when it has a name, a photo and is in stock.
// //  * Anything else (blank rows, missing photos, sold-out items) is hidden from the
// //  * product line, so customers only ever see items they can actually order.
// //  * To sell something out, set its stock to 0 in data/catalog.ts.
// //  */
// // export function isAvailable(p: StoreProduct) {
// //   return Boolean(p.name && p.name.trim()) && Boolean(p.image) && p.stock > 0;
// // }

// // const AVAILABLE_PRODUCTS = STORE_PRODUCTS.filter(isAvailable);

// // /* -------------------------------------------------------------------------- */
// // /*  CLASSES                                                                   */
// // /*  The catalogue categories are too broad (most items sit under              */
// // /*  "Self-care Basics"), so the product line groups items into these          */
// // /*  classes by product name instead.                                          */
// // /* -------------------------------------------------------------------------- */

// // type ShopClass = { key: string; name: string; blurb: string };

// // /** Display order of the classes on the page. */
// // const SHOP_CLASSES: ShopClass[] = [
// //   {
// //     key: "skin",
// //     name: "Skincare",
// //     blurb: "Masks, toners, cleansers, serums and creams for a softer glow.",
// //   },
// //   {
// //     key: "body",
// //     name: "Bath & Body",
// //     blurb: "Washes, scrubs, foot care and everyday bath rituals.",
// //   },
// //   {
// //     key: "hair",
// //     name: "Hair Care & Accessories",
// //     blurb: "Bonnets, combs, oils and the little things that keep hair happy.",
// //   },
// //   {
// //     key: "makeup",
// //     name: "Makeup & Lashes",
// //     blurb: "Glosses, lashes, liners and finishing touches.",
// //   },
// //   {
// //     key: "candles",
// //     name: "Candles",
// //     blurb: "Light the mood, slow the evening.",
// //   },
// //   {
// //     key: "fragrance",
// //     name: "Home Fragrance & Diffusers",
// //     blurb: "Room sprays, diffusers, oils and incense for a home that smells like you.",
// //   },
// //   {
// //     key: "home",
// //     name: "Home, Decor & Accessories",
// //     blurb: "Little details, lived in beautifully.",
// //   },
// //   {
// //     key: "tea",
// //     name: "Tea, Coffee & Treats",
// //     blurb: "A warm cup for the slow moments.",
// //   },
// //   {
// //     key: "books",
// //     name: "Books & Journals",
// //     blurb: "A little inspiration for a softer everyday.",
// //   },
// // ];

// // /** First matching rule wins, so the order matters. Anything unmatched goes to "home". */
// // const CLASS_RULES: [string, RegExp][] = [
// //   ["candles", /candle|flickering flame|aroma di rogito|bougie|calabash/i],
// //   ["tea", /\b(tea|coffee|frappe|sweetener|mokate|twinings|loyd)\b/i],
// //   ["books", /\b(journal|book|sketch)\b/i],
// //   [
// //     "makeup",
// //     /lip ?gloss|glassy gloss|\bgloss\b|eyeliner|eyelash|lashes|press-on|nails|setting spray|makeup spray|blossomakeup/i,
// //   ],
// //   ["body", /hair & body fragrance/i],
// //   ["skin", /facial towel|makeup remover/i],
// //   [
// //     "fragrance",
// //     /fragranc|diffuser|room spray|air freshener|incense|fragrant disc|essential oil|lime oil|perfume oil|aroma/i,
// //   ],
// //   [
// //     "hair",
// //     /\bhair\b|bonnet|comb\b|brush|keratin|argan|olive oil|headband/i,
// //   ],
// //   ["body", /dr\.? ?teal|urea repair|oil gel/i],
// //   [
// //     "body",
// //     /body|foot|socks|toes|hand balm|deodorant|bath|soap|razor|towel|cottonelle|scrub|crystals/i,
// //   ],
// //   [
// //     "skin",
// //     /mask|toner|serum|cleanser|cleansing balm|cream|creame|moisturi[sz]er|sunscreen|sun protection|\bsun\b|pore pad|\bpad\b|pimple|facial|lip treatment|ceramide|jelly|collagen|niacinamide|azelaic|kojic|vitamin c|eucerin|la ?roche|auva|\banua\b|joseon|\bboj\b|medicube|\btila\b/i,
// //   ],
// // ];

// // function classKeyOf(p: StoreProduct): string {
// //   const name = p.name.trim();
// //   for (const [key, re] of CLASS_RULES) {
// //     if (re.test(name)) return key;
// //   }
// //   return "home";
// // }

// // /**
// //  * Header category pages (/product-line/<slug>). Each one shows every available
// //  * product from the listed classes. Unknown slugs show the full product line.
// //  */
// // const GROUPS: Record<
// //   string,
// //   { eyebrow: string; title: string; italic: string; blurb: string; classes: string[] }
// // > = {
// //   skincare: {
// //     eyebrow: "SHOP SKINCARE",
// //     title: "Skincare",
// //     italic: "Collection.",
// //     blurb: "Every skincare piece that is available right now: masks, toners, cleansers, serums, creams and sun care.",
// //     classes: ["skin"],
// //   },
// //   "home-decor": {
// //     eyebrow: "SHOP HOME & DECOR",
// //     title: "Home & Decor",
// //     italic: "Collection.",
// //     blurb: "Everything for a softer home: decor, candles, diffusers and the little details in between.",
// //     classes: ["home", "candles", "fragrance"],
// //   },
// //   books: {
// //     eyebrow: "SHOP BOOKS",
// //     title: "Books &",
// //     italic: "Journals.",
// //     blurb: "Books and journals for slow mornings and quiet evenings.",
// //     classes: ["books"],
// //   },
// // };

// // const CLASS_BY_ID = new Map<number, string>(
// //   AVAILABLE_PRODUCTS.map((p) => [p.id, classKeyOf(p)]),
// // );

// // const CLASS_NAME: Record<string, string> = Object.fromEntries(
// //   SHOP_CLASSES.map((c) => [c.key, c.name]),
// // );

// // /* -------------------------------------------------------------------------- */
// // /*  SEARCH (used by the header search box and the search results page)        */
// // /* -------------------------------------------------------------------------- */

// // /** Every available product whose name, category or class contains all the typed words. */
// // export function searchProducts(query: string): StoreProduct[] {
// //   const terms = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
// //   if (terms.length === 0) return [];

// //   const phrase = terms.join(" ");
// //   const scored: { product: StoreProduct; score: number; order: number }[] = [];

// //   AVAILABLE_PRODUCTS.forEach((product, order) => {
// //     const name = product.name.trim().toLowerCase();
// //     const category =
// //       product.category === "Self-care Basics" ? "" : product.category;
// //     const haystack = `${name} ${category} ${
// //       CLASS_NAME[CLASS_BY_ID.get(product.id) ?? "home"]
// //     }`.toLowerCase();

// //     if (!terms.every((term) => haystack.includes(term))) return;

// //     // Best matches first: name starts with it, name contains it, then the rest.
// //     const score = name.startsWith(phrase) ? 0 : name.includes(phrase) ? 1 : 2;
// //     scored.push({ product, score, order });
// //   });

// //   return scored
// //     .sort((a, b) => a.score - b.score || a.order - b.order)
// //     .map((item) => item.product);
// // }

// // /* -------------------------------------------------------------------------- */
// // /*  SHARED BITS                                                               */
// // /* -------------------------------------------------------------------------- */

// // type Sort = "featured" | "low" | "high" | "az";

// // // 6 rows x 4 per row (used by the single-category grid)
// // const INITIAL_VISIBLE = 24;

// // // Items shown per class before "See all" (2 rows of 4 on desktop)
// // const PER_CLASS_VISIBLE = 8;

// // const PRICE_BANDS: [string, number, number][] = [
// //   ["Any price", 0, Infinity],
// //   ["Under ₦10,000", 0, 10000],
// //   ["₦10,000 – ₦20,000", 10000, 20000],
// //   ["₦20,000 – ₦40,000", 20000, 40000],
// //   ["Over ₦40,000", 40000, Infinity],
// // ];

// // const SELECT_CLASS =
// //   "min-h-12 border border-[#D8C8B7] bg-[#F7F2EA] px-4 text-xs text-[#5A4037] outline-none transition-colors focus:border-[#4B165C]";

// // const GRID_CLASS =
// //   "grid grid-cols-2 gap-x-3 gap-y-10 sm:gap-x-5 sm:gap-y-14 lg:grid-cols-4";

// // function sortList(list: StoreProduct[], sort: Sort) {
// //   if (sort === "low") return [...list].sort((a, b) => a.price - b.price);
// //   if (sort === "high") return [...list].sort((a, b) => b.price - a.price);
// //   if (sort === "az") return [...list].sort((a, b) => a.name.localeCompare(b.name));
// //   return list;
// // }

// // /* -------------------------------------------------------------------------- */
// // /*  FilterableGrid — flat grid, used by every collection page                 */
// // /* -------------------------------------------------------------------------- */

// // /** Searchable, filterable, sortable grid. Used by every collection page. */
// // export function FilterableGrid({
// //   fixedCategory,
// //   onAddToBag,
// //   saved,
// //   onToggleSaved,
// //   go,
// // }: CommerceProps & { fixedCategory?: string }) {
// //   const [q, setQ] = useState("");
// //   const [cat, setCat] = useState(fixedCategory ?? "All");
// //   const [sort, setSort] = useState<Sort>("featured");
// //   const [band, setBand] = useState(0);
// //   const [onlyNew, setOnlyNew] = useState(false);
// //   const [showAll, setShowAll] = useState(false);

// //   const results = useMemo(() => {
// //     const term = q.trim().toLowerCase();
// //     const [, lo, hi] = PRICE_BANDS[band];

// //     const list = AVAILABLE_PRODUCTS.filter((p) => {
// //       if (fixedCategory && p.category !== fixedCategory) return false;
// //       if (!fixedCategory && cat !== "All" && p.category !== cat) return false;

// //       if (
// //         term &&
// //         !`${p.name} ${p.category} ${p.tag ?? ""}`.toLowerCase().includes(term)
// //       ) {
// //         return false;
// //       }

// //       if (p.price < lo || p.price >= hi) return false;
// //       if (onlyNew && p.tag !== "NEW") return false;

// //       return true;
// //     });

// //     return sortList(list, sort);
// //   }, [q, cat, sort, band, onlyNew, fixedCategory]);

// //   // Go back to the first 24 whenever the filters change.
// //   useEffect(() => {
// //     setShowAll(false);
// //   }, [q, cat, sort, band, onlyNew, fixedCategory]);

// //   const displayed = showAll ? results : results.slice(0, INITIAL_VISIBLE);
// //   const hiddenCount = results.length - displayed.length;

// //   const hasFilters =
// //     q ||
// //     (!fixedCategory && cat !== "All") ||
// //     band !== 0 ||
// //     onlyNew ||
// //     sort !== "featured";

// //   function reset() {
// //     setQ("");
// //     setCat(fixedCategory ?? "All");
// //     setSort("featured");
// //     setBand(0);
// //     setOnlyNew(false);
// //     setShowAll(false);
// //   }

// //   return (
// //     <div>
// //       <div className="border-y border-[#E6D9CA] py-6">
// //         <div className="flex flex-col gap-4 lg:flex-row lg:items-center">
// //           <label className="relative flex-1">
// //             <span className="sr-only">Search products</span>

// //             <Search
// //               size={18}
// //               className="absolute left-4 top-1/2 -translate-y-1/2 text-[#9A8061]"
// //             />

// //             <input
// //               type="search"
// //               value={q}
// //               onChange={(e) => setQ(e.target.value)}
// //               placeholder="Search skincare, candles, hair, fragrance…"
// //               className="min-h-12 w-full border border-[#D8C8B7] bg-[#F7F2EA] pl-11 pr-4 text-sm text-[#5A4037] outline-none transition-all placeholder:text-[#98877D] focus:border-[#4B165C] focus:ring-2 focus:ring-[#4B165C]/10"
// //             />
// //           </label>

// //           <div className="flex flex-wrap items-center gap-3">
// //             <SlidersHorizontal
// //               size={17}
// //               className="hidden text-[#9A8061] sm:block"
// //             />

// //             <select
// //               aria-label="Price"
// //               value={band}
// //               onChange={(e) => setBand(Number(e.target.value))}
// //               className={SELECT_CLASS}
// //             >
// //               {PRICE_BANDS.map(([label], i) => (
// //                 <option key={label} value={i}>
// //                   {label}
// //                 </option>
// //               ))}
// //             </select>

// //             <select
// //               aria-label="Sort"
// //               value={sort}
// //               onChange={(e) => setSort(e.target.value as Sort)}
// //               className={SELECT_CLASS}
// //             >
// //               <option value="featured">Featured</option>
// //               <option value="low">Price: low to high</option>
// //               <option value="high">Price: high to low</option>
// //               <option value="az">Name: A to Z</option>
// //             </select>

// //             <button
// //               type="button"
// //               aria-pressed={onlyNew}
// //               onClick={() => setOnlyNew((v) => !v)}
// //               className={`min-h-12 border px-5 text-[10px] font-semibold tracking-[0.14em] transition-all duration-300 ${
// //                 onlyNew
// //                   ? "border-[#4B165C] bg-[#4B165C] text-[#F7F2EA]"
// //                   : "border-[#D8C8B7] text-[#6D594D] hover:border-[#4B165C] hover:text-[#4B165C]"
// //               }`}
// //             >
// //               NEW IN
// //             </button>
// //           </div>
// //         </div>

// //         {!fixedCategory && (
// //           <div className="mt-5 flex flex-wrap gap-2">
// //             {["All", ...COLLECTIONS.map((c) => c.name)].map((name) => (
// //               <button
// //                 key={name}
// //                 type="button"
// //                 onClick={() => setCat(name)}
// //                 aria-pressed={cat === name}
// //                 className={`rounded-full border px-4 py-2.5 text-[10px] transition-all duration-300 sm:text-xs ${
// //                   cat === name
// //                     ? "border-[#4B165C] bg-[#4B165C] text-[#F7F2EA] shadow-md"
// //                     : "border-[#CDBBAA] bg-[#F7F2EA]/60 text-[#6D594D] hover:border-[#4B165C] hover:text-[#4B165C]"
// //                 }`}
// //               >
// //                 {name}
// //               </button>
// //             ))}
// //           </div>
// //         )}
// //       </div>

// //       <div className="flex items-center justify-between py-5 text-xs text-[#89766A]">
// //         <p>
// //           Showing{" "}
// //           <span className="font-semibold text-[#4B165C]">
// //             {displayed.length}
// //           </span>{" "}
// //           of{" "}
// //           <span className="font-semibold text-[#4B165C]">
// //             {results.length}
// //           </span>{" "}
// //           lovely {results.length === 1 ? "find" : "finds"}
// //         </p>

// //         {hasFilters && (
// //           <button
// //             type="button"
// //             onClick={reset}
// //             className="flex items-center gap-1.5 text-[#4B165C] underline underline-offset-4"
// //           >
// //             <X size={13} />
// //             Clear filters
// //           </button>
// //         )}
// //       </div>

// //       {results.length === 0 ? (
// //         <div className="py-20 text-center">
// //           <p className="font-serif text-3xl italic text-[#4B165C]">
// //             Nothing quite like that, yet.
// //           </p>

// //           <p className="mt-3 text-sm text-[#89766A]">
// //             Try another word or clear your filters.
// //           </p>

// //           <button
// //             type="button"
// //             onClick={reset}
// //             className="mt-7 border border-[#4B165C] px-7 py-4 text-[10px] font-semibold tracking-[0.15em] text-[#4B165C] hover:bg-[#4B165C] hover:text-[#F7F2EA]"
// //           >
// //             CLEAR FILTERS
// //           </button>
// //         </div>
// //       ) : (
// //         <>
// //           <div className={GRID_CLASS}>
// //             {displayed.map((p, i) => (
// //               <Reveal key={p.id} delay={(i % 4) * 90}>
// //                 <ProductCard
// //                   product={p}
// //                   variant="overlay"
// //                   onAddToBag={onAddToBag}
// //                   isSaved={saved.includes(p.id)}
// //                   onToggleSaved={onToggleSaved}
// //                   go={go}
// //                 />
// //               </Reveal>
// //             ))}
// //           </div>

// //           {hiddenCount > 0 && (
// //             <div className="mt-14 flex justify-center">
// //               <button
// //                 type="button"
// //                 onClick={() => setShowAll(true)}
// //                 className="group inline-flex items-center gap-4 border border-[#4B165C] px-9 py-4 text-[10px] font-semibold tracking-[0.16em] text-[#4B165C] transition-all duration-300 hover:bg-[#4B165C] hover:text-[#F7F2EA]"
// //               >
// //                 SEE MORE ({hiddenCount})
// //                 <ArrowUpRight
// //                   size={15}
// //                   className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
// //                 />
// //               </button>
// //             </div>
// //           )}
// //         </>
// //       )}
// //     </div>
// //   );
// // }

// // /* -------------------------------------------------------------------------- */
// // /*  ClassifiedProductLine — the full product line, arranged in classes        */
// // /* -------------------------------------------------------------------------- */

// // function ClassifiedProductLine({
// //   onAddToBag,
// //   saved,
// //   onToggleSaved,
// //   go,
// //   classes,
// // }: CommerceProps & { classes?: string[] }) {
// //   const [q, setQ] = useState("");
// //   const [activeClass, setActiveClass] = useState("All");
// //   const [sort, setSort] = useState<Sort>("featured");
// //   const [band, setBand] = useState(0);
// //   const [onlyNew, setOnlyNew] = useState(false);
// //   const [expanded, setExpanded] = useState<string[]>([]);

// //   // Available items that match the search, price and "new in" filters.
// //   const filtered = useMemo(() => {
// //     const term = q.trim().toLowerCase();
// //     const [, lo, hi] = PRICE_BANDS[band];

// //     return AVAILABLE_PRODUCTS.filter((p) => {
// //       if (classes && !classes.includes(CLASS_BY_ID.get(p.id) ?? "home")) {
// //         return false;
// //       }

// //       if (
// //         term &&
// //         !`${p.name} ${p.category} ${p.tag ?? ""} ${
// //           CLASS_NAME[CLASS_BY_ID.get(p.id) ?? "home"]
// //         }`
// //           .toLowerCase()
// //           .includes(term)
// //       ) {
// //         return false;
// //       }

// //       if (p.price < lo || p.price >= hi) return false;
// //       if (onlyNew && p.tag !== "NEW") return false;

// //       return true;
// //     });
// //   }, [q, band, onlyNew, classes]);

// //   // One section per class, each sorted on its own.
// //   const sections = useMemo(
// //     () =>
// //       SHOP_CLASSES.map((c) => ({
// //         ...c,
// //         items: sortList(
// //           filtered.filter((p) => CLASS_BY_ID.get(p.id) === c.key),
// //           sort,
// //         ),
// //       })).filter((s) => s.items.length > 0),
// //     [filtered, sort],
// //   );

// //   const total = sections.reduce((sum, s) => sum + s.items.length, 0);

// //   // If the chosen class has no results any more, fall back to showing everything.
// //   const classIsEmpty =
// //     activeClass !== "All" && !sections.some((s) => s.key === activeClass);

// //   useEffect(() => {
// //     if (classIsEmpty) setActiveClass("All");
// //   }, [classIsEmpty]);

// //   const visibleSections =
// //     activeClass === "All"
// //       ? sections
// //       : sections.filter((s) => s.key === activeClass);

// //   const hasFilters =
// //     q !== "" ||
// //     activeClass !== "All" ||
// //     band !== 0 ||
// //     onlyNew ||
// //     sort !== "featured";

// //   function reset() {
// //     setQ("");
// //     setActiveClass("All");
// //     setSort("featured");
// //     setBand(0);
// //     setOnlyNew(false);
// //     setExpanded([]);
// //   }

// //   function toggleExpanded(key: string) {
// //     setExpanded((current) =>
// //       current.includes(key)
// //         ? current.filter((k) => k !== key)
// //         : [...current, key],
// //     );
// //   }

// //   const chipClass = (active: boolean) =>
// //     `shrink-0 rounded-full border px-4 py-2.5 text-[10px] transition-all duration-300 sm:text-xs ${
// //       active
// //         ? "border-[#4B165C] bg-[#4B165C] text-[#F7F2EA] shadow-md"
// //         : "border-[#CDBBAA] bg-[#F7F2EA]/80 text-[#6D594D] hover:border-[#4B165C] hover:text-[#4B165C]"
// //     }`;

// //   return (
// //     <div>
// //       {/* SEARCH + FILTERS */}
// //       <div className="border-t border-[#E6D9CA] py-6">
// //         <div className="flex flex-col gap-4 lg:flex-row lg:items-center">
// //           <label className="relative flex-1">
// //             <span className="sr-only">Search products</span>

// //             <Search
// //               size={18}
// //               className="absolute left-4 top-1/2 -translate-y-1/2 text-[#9A8061]"
// //             />

// //             <input
// //               type="search"
// //               value={q}
// //               onChange={(e) => setQ(e.target.value)}
// //               placeholder="Search skincare, candles, hair, fragrance…"
// //               className="min-h-12 w-full border border-[#D8C8B7] bg-[#F7F2EA] pl-11 pr-4 text-sm text-[#5A4037] outline-none transition-all placeholder:text-[#98877D] focus:border-[#4B165C] focus:ring-2 focus:ring-[#4B165C]/10"
// //             />
// //           </label>

// //           <div className="flex flex-wrap items-center gap-3">
// //             <SlidersHorizontal
// //               size={17}
// //               className="hidden text-[#9A8061] sm:block"
// //             />

// //             <select
// //               aria-label="Price"
// //               value={band}
// //               onChange={(e) => setBand(Number(e.target.value))}
// //               className={SELECT_CLASS}
// //             >
// //               {PRICE_BANDS.map(([label], i) => (
// //                 <option key={label} value={i}>
// //                   {label}
// //                 </option>
// //               ))}
// //             </select>

// //             <select
// //               aria-label="Sort"
// //               value={sort}
// //               onChange={(e) => setSort(e.target.value as Sort)}
// //               className={SELECT_CLASS}
// //             >
// //               <option value="featured">Featured</option>
// //               <option value="low">Price: low to high</option>
// //               <option value="high">Price: high to low</option>
// //               <option value="az">Name: A to Z</option>
// //             </select>

// //             <button
// //               type="button"
// //               aria-pressed={onlyNew}
// //               onClick={() => setOnlyNew((v) => !v)}
// //               className={`min-h-12 border px-5 text-[10px] font-semibold tracking-[0.14em] transition-all duration-300 ${
// //                 onlyNew
// //                   ? "border-[#4B165C] bg-[#4B165C] text-[#F7F2EA]"
// //                   : "border-[#D8C8B7] text-[#6D594D] hover:border-[#4B165C] hover:text-[#4B165C]"
// //               }`}
// //             >
// //               NEW IN
// //             </button>
// //           </div>
// //         </div>
// //       </div>

// //       {/* CLASS CHIPS (stay under the header while scrolling) */}
// //       {(!classes || classes.length > 1) && (
// //       <div className="sticky top-[76px] z-30 -mx-5 border-y border-[#E6D9CA] bg-[#EFE6DC]/95 px-5 py-3 backdrop-blur-md sm:top-[94px] sm:-mx-10 sm:px-10 lg:top-[108px]">
// //         <div
// //           className="flex gap-2 overflow-x-auto pb-1"
// //           style={{ scrollbarWidth: "none" }}
// //         >
// //           <button
// //             type="button"
// //             onClick={() => setActiveClass("All")}
// //             aria-pressed={activeClass === "All"}
// //             className={chipClass(activeClass === "All")}
// //           >
// //             All ({total})
// //           </button>

// //           {sections.map((s) => (
// //             <button
// //               key={s.key}
// //               type="button"
// //               onClick={() => setActiveClass(s.key)}
// //               aria-pressed={activeClass === s.key}
// //               className={chipClass(activeClass === s.key)}
// //             >
// //               {s.name} ({s.items.length})
// //             </button>
// //           ))}
// //         </div>
// //       </div>
// //       )}

// //       <div className="flex items-center justify-between py-5 text-xs text-[#89766A]">
// //         <p>
// //           <span className="font-semibold text-[#4B165C]">{total}</span> lovely{" "}
// //           {total === 1 ? "find" : "finds"} in{" "}
// //           <span className="font-semibold text-[#4B165C]">
// //             {visibleSections.length}
// //           </span>{" "}
// //           {visibleSections.length === 1 ? "collection" : "collections"}
// //         </p>

// //         {hasFilters && (
// //           <button
// //             type="button"
// //             onClick={reset}
// //             className="flex items-center gap-1.5 text-[#4B165C] underline underline-offset-4"
// //           >
// //             <X size={13} />
// //             Clear filters
// //           </button>
// //         )}
// //       </div>

// //       {/* SECTIONS */}
// //       {total === 0 ? (
// //         <div className="py-20 text-center">
// //           <p className="font-serif text-3xl italic text-[#4B165C]">
// //             Nothing quite like that, yet.
// //           </p>

// //           <p className="mt-3 text-sm text-[#89766A]">
// //             Try another word or clear your filters.
// //           </p>

// //           <button
// //             type="button"
// //             onClick={reset}
// //             className="mt-7 border border-[#4B165C] px-7 py-4 text-[10px] font-semibold tracking-[0.15em] text-[#4B165C] hover:bg-[#4B165C] hover:text-[#F7F2EA]"
// //           >
// //             CLEAR FILTERS
// //           </button>
// //         </div>
// //       ) : (
// //         <div className="space-y-20 sm:space-y-28">
// //           {visibleSections.map((section, sectionIndex) => {
// //             // Category pages and a single chosen class always show everything.
// //             const showEverything =
// //               Boolean(classes) ||
// //               activeClass !== "All" ||
// //               expanded.includes(section.key);

// //             const shown = showEverything
// //               ? section.items
// //               : section.items.slice(0, PER_CLASS_VISIBLE);

// //             const hidden = section.items.length - shown.length;

// //             return (
// //               <section
// //                 key={section.key}
// //                 id={`class-${section.key}`}
// //                 aria-labelledby={`class-title-${section.key}`}
// //                 className="scroll-mt-52"
// //               >
// //                 <Reveal direction="none">
// //                   <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
// //                     <div className="max-w-2xl">
// //                       <p className="text-[9px] font-medium tracking-[0.24em] text-[#7D8768] sm:text-[10px]">
// //                         {String(sectionIndex + 1).padStart(2, "0")} —{" "}
// //                         {section.items.length}{" "}
// //                         {section.items.length === 1 ? "PIECE" : "PIECES"}
// //                       </p>

// //                       <h2
// //                         id={`class-title-${section.key}`}
// //                         className="mt-3 font-serif text-3xl leading-[1.1] tracking-[-0.04em] text-[#4B165C] sm:text-4xl"
// //                       >
// //                         {section.name}
// //                       </h2>

// //                       <p className="mt-3 text-sm leading-7 text-[#7A685E]">
// //                         {section.blurb}
// //                       </p>
// //                     </div>

// //                     {!classes &&
// //                       activeClass === "All" &&
// //                       section.items.length > PER_CLASS_VISIBLE && (
// //                         <button
// //                           type="button"
// //                           onClick={() => toggleExpanded(section.key)}
// //                           className="group inline-flex items-center gap-3 self-start border-b border-[#B99A62] pb-2 text-[10px] font-semibold tracking-[0.17em] text-[#4B165C] transition-colors hover:text-[#7D8768] sm:self-auto"
// //                         >
// //                           {showEverything
// //                             ? "SHOW LESS"
// //                             : `SEE ALL ${section.items.length}`}
// //                           <ArrowUpRight
// //                             size={15}
// //                             className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
// //                           />
// //                         </button>
// //                       )}
// //                   </div>
// //                 </Reveal>

// //                 <div className="mb-8 mt-6 h-px w-full bg-gradient-to-r from-[#B99A62]/70 via-[#D8C8B7] to-transparent sm:mb-10" />

// //                 <div className={GRID_CLASS}>
// //                   {shown.map((p, i) => (
// //                     <Reveal key={p.id} delay={(i % 4) * 90}>
// //                       <ProductCard
// //                         product={p}
// //                         variant="overlay"
// //                         onAddToBag={onAddToBag}
// //                         isSaved={saved.includes(p.id)}
// //                         onToggleSaved={onToggleSaved}
// //                         go={go}
// //                       />
// //                     </Reveal>
// //                   ))}
// //                 </div>

// //                 {hidden > 0 && (
// //                   <div className="mt-12 flex justify-center">
// //                     <button
// //                       type="button"
// //                       onClick={() => toggleExpanded(section.key)}
// //                       className="group inline-flex items-center gap-4 border border-[#4B165C] px-9 py-4 text-[10px] font-semibold tracking-[0.16em] text-[#4B165C] transition-all duration-300 hover:bg-[#4B165C] hover:text-[#F7F2EA]"
// //                     >
// //                       SEE ALL {section.name.toUpperCase()} ({hidden} MORE)
// //                       <ArrowUpRight
// //                         size={15}
// //                         className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
// //                       />
// //                     </button>
// //                   </div>
// //                 )}
// //               </section>
// //             );
// //           })}
// //         </div>
// //       )}
// //     </div>
// //   );
// // }

// // /* -------------------------------------------------------------------------- */
// // /*  SEARCH RESULTS PAGE  (/search?q=...)                                      */
// // /* -------------------------------------------------------------------------- */

// // export function SearchResultsPage({
// //   query,
// //   onAddToBag,
// //   saved,
// //   onToggleSaved,
// //   go,
// // }: CommerceProps & { query: string }) {
// //   const [sort, setSort] = useState<Sort>("featured");
// //   const [band, setBand] = useState(0);
// //   const [activeClass, setActiveClass] = useState("All");

// //   const matches = useMemo(() => searchProducts(query), [query]);

// //   // Price filter first, so the class counts always match what will be shown.
// //   const inBand = useMemo(() => {
// //     const [, lo, hi] = PRICE_BANDS[band];
// //     return matches.filter((p) => p.price >= lo && p.price < hi);
// //   }, [matches, band]);

// //   const classCounts = SHOP_CLASSES.map((c) => ({
// //     ...c,
// //     count: inBand.filter((p) => CLASS_BY_ID.get(p.id) === c.key).length,
// //   })).filter((c) => c.count > 0);

// //   const effectiveClass = classCounts.some((c) => c.key === activeClass)
// //     ? activeClass
// //     : "All";

// //   const results = useMemo(() => {
// //     const list =
// //       effectiveClass === "All"
// //         ? inBand
// //         : inBand.filter((p) => CLASS_BY_ID.get(p.id) === effectiveClass);

// //     // "Featured" keeps the best-match order from the search.
// //     return sortList(list, sort);
// //   }, [inBand, effectiveClass, sort]);

// //   const trimmed = query.trim();

// //   const chipClass = (active: boolean) =>
// //     `shrink-0 rounded-full border px-4 py-2.5 text-[10px] transition-all duration-300 sm:text-xs ${
// //       active
// //         ? "border-[#4B165C] bg-[#4B165C] text-[#F7F2EA] shadow-md"
// //         : "border-[#CDBBAA] bg-[#F7F2EA]/80 text-[#6D594D] hover:border-[#4B165C] hover:text-[#4B165C]"
// //     }`;

// //   const suggestions: [string, string][] = [
// //     ["Skincare", "/product-line/skincare"],
// //     ["Home & Decor", "/product-line/home-decor"],
// //     ["Books", "/product-line/books"],
// //     ["Full product line", "/product-line"],
// //   ];

// //   return (
// //     <section className="relative min-h-[70vh] overflow-x-clip bg-[#EFE6DC] px-5 pb-24 pt-36 sm:px-10 sm:pt-44 lg:pb-32">
// //       <div className="relative mx-auto max-w-[1500px]">
// //         <button
// //           type="button"
// //           onClick={() => go("/product-line")}
// //           className="group mb-10 inline-flex items-center gap-3 text-[10px] font-semibold tracking-[0.16em] text-[#4B165C] transition-colors duration-300 hover:text-[#9A8061]"
// //         >
// //           <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[#B99A62]/50 transition-all duration-300 group-hover:border-[#4B165C] group-hover:bg-[#4B165C] group-hover:text-[#F7F2EA]">
// //             <ArrowLeft size={15} />
// //           </span>
// //           BACK TO PRODUCT LINE
// //         </button>

// //         <Eyebrow>SEARCH RESULTS</Eyebrow>

// //         <h1 className="mt-6 font-serif text-4xl leading-[1.1] tracking-[-0.04em] text-[#4B165C] sm:text-5xl lg:text-6xl">
// //           {trimmed ? (
// //             <>
// //               Results for{" "}
// //               <em className="break-words text-[#9A8061]">“{trimmed}”</em>
// //             </>
// //           ) : (
// //             <>
// //               Search <em className="text-[#9A8061]">the store.</em>
// //             </>
// //           )}
// //         </h1>

// //         {trimmed && (
// //           <p className="mt-5 text-sm text-[#7A685E]">
// //             <span className="font-semibold text-[#4B165C]">{matches.length}</span>{" "}
// //             {matches.length === 1 ? "product" : "products"} found
// //           </p>
// //         )}

// //         {matches.length > 0 && (
// //           <>
// //             <div className="mt-10 border-t border-[#E6D9CA] py-6">
// //               <div className="flex flex-wrap items-center gap-3">
// //                 <SlidersHorizontal
// //                   size={17}
// //                   className="hidden text-[#9A8061] sm:block"
// //                 />

// //                 <select
// //                   aria-label="Price"
// //                   value={band}
// //                   onChange={(e) => setBand(Number(e.target.value))}
// //                   className={SELECT_CLASS}
// //                 >
// //                   {PRICE_BANDS.map(([label], i) => (
// //                     <option key={label} value={i}>
// //                       {label}
// //                     </option>
// //                   ))}
// //                 </select>

// //                 <select
// //                   aria-label="Sort"
// //                   value={sort}
// //                   onChange={(e) => setSort(e.target.value as Sort)}
// //                   className={SELECT_CLASS}
// //                 >
// //                   <option value="featured">Best match</option>
// //                   <option value="low">Price: low to high</option>
// //                   <option value="high">Price: high to low</option>
// //                   <option value="az">Name: A to Z</option>
// //                 </select>
// //               </div>

// //               {classCounts.length > 1 && (
// //                 <div className="mt-5 flex flex-wrap gap-2">
// //                   <button
// //                     type="button"
// //                     onClick={() => setActiveClass("All")}
// //                     aria-pressed={effectiveClass === "All"}
// //                     className={chipClass(effectiveClass === "All")}
// //                   >
// //                     All ({inBand.length})
// //                   </button>

// //                   {classCounts.map((c) => (
// //                     <button
// //                       key={c.key}
// //                       type="button"
// //                       onClick={() => setActiveClass(c.key)}
// //                       aria-pressed={effectiveClass === c.key}
// //                       className={chipClass(effectiveClass === c.key)}
// //                     >
// //                       {c.name} ({c.count})
// //                     </button>
// //                   ))}
// //                 </div>
// //               )}
// //             </div>

// //             {results.length === 0 ? (
// //               <div className="py-16 text-center">
// //                 <p className="font-serif text-2xl italic text-[#4B165C]">
// //                   Nothing in that price range.
// //                 </p>
// //                 <button
// //                   type="button"
// //                   onClick={() => setBand(0)}
// //                   className="mt-6 border border-[#4B165C] px-7 py-4 text-[10px] font-semibold tracking-[0.15em] text-[#4B165C] hover:bg-[#4B165C] hover:text-[#F7F2EA]"
// //                 >
// //                   ANY PRICE
// //                 </button>
// //               </div>
// //             ) : (
// //               <div className={`mt-4 ${GRID_CLASS}`}>
// //                 {results.map((p, i) => (
// //                   <Reveal key={p.id} delay={(i % 4) * 90}>
// //                     <ProductCard
// //                       product={p}
// //                       variant="overlay"
// //                       onAddToBag={onAddToBag}
// //                       isSaved={saved.includes(p.id)}
// //                       onToggleSaved={onToggleSaved}
// //                       go={go}
// //                     />
// //                   </Reveal>
// //                 ))}
// //               </div>
// //             )}
// //           </>
// //         )}

// //         {matches.length === 0 && (
// //           <div className="mt-14 max-w-xl">
// //             <p className="font-serif text-3xl italic text-[#4B165C]">
// //               {trimmed ? "We couldn't find a match." : "What are you looking for?"}
// //             </p>

// //             <p className="mt-4 text-sm leading-7 text-[#7A685E]">
// //               {trimmed
// //                 ? "Check the spelling, try a shorter word, or browse one of our collections instead."
// //                 : "Type a product, brand or category in the search box above, or browse a collection."}
// //             </p>

// //             <div className="mt-8 flex flex-wrap gap-3">
// //               {suggestions.map(([label, path]) => (
// //                 <button
// //                   key={path}
// //                   type="button"
// //                   onClick={() => go(path)}
// //                   className="inline-flex items-center gap-3 border border-[#4B165C] px-6 py-3.5 text-[10px] font-semibold tracking-[0.15em] text-[#4B165C] transition-all duration-300 hover:bg-[#4B165C] hover:text-[#F7F2EA]"
// //                 >
// //                   {label.toUpperCase()}
// //                   <ArrowUpRight size={14} />
// //                 </button>
// //               ))}
// //             </div>
// //           </div>
// //         )}
// //       </div>
// //     </section>
// //   );
// // }

// // /* -------------------------------------------------------------------------- */
// // /*  PAGE                                                                      */
// // /* -------------------------------------------------------------------------- */

// // export default function ProductLinePage({
// //   group,
// //   ...props
// // }: CommerceProps & { group?: string }) {
// //   const info = group ? GROUPS[group] : undefined;

// //   return (
// //     <section className="relative overflow-x-clip bg-[#EFE6DC] px-5 pb-24 pt-36 sm:px-10 sm:pt-44 lg:pb-32">
// //       <div className="pointer-events-none absolute -right-40 top-24 h-96 w-96 rounded-full border border-[#B99A62]/20" />

// //       <div className="relative mx-auto max-w-[1500px]">
// //         {/* Back to Home */}
// //         <button
// //           type="button"
// //           onClick={() => props.go("/")}
// //           className="group mb-10 inline-flex items-center gap-3 text-[10px] font-semibold tracking-[0.16em] text-[#4B165C] transition-colors duration-300 hover:text-[#9A8061]"
// //         >
// //           <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[#B99A62]/50 transition-all duration-300 group-hover:border-[#4B165C] group-hover:bg-[#4B165C] group-hover:text-[#F7F2EA]">
// //             <ArrowLeft size={15} />
// //           </span>

// //           BACK TO HOME
// //         </button>

// //         <Eyebrow>{info ? info.eyebrow : "THE FULL EDIT"}</Eyebrow>

// //         <h1 className="mt-6 font-serif text-5xl leading-[1.05] tracking-[-0.045em] text-[#4B165C] sm:text-6xl lg:text-7xl">
// //           {info ? info.title : "The Soft Edit"}
// //           <br />
// //           <em className="text-[#9A8061]">
// //             {info ? info.italic : "Product Line."}
// //           </em>
// //         </h1>

// //         <p className="mt-6 max-w-xl text-sm leading-8 text-[#7A685E] sm:text-base">
// //           {info
// //             ? info.blurb
// //             : "Everything that is available right now, arranged by collection. Hover for the details, tap the heart to save your favourites."}
// //         </p>

// //         <div className="mt-12">
// //           <ClassifiedProductLine {...props} classes={info?.classes} />
// //         </div>

// //         <div className="mt-20 flex flex-wrap items-center justify-center gap-4 text-center">
// //           <span className="h-px w-10 bg-[#B99A62]/70" />

// //           <p className="font-serif text-lg italic text-[#7D8768]">
// //             Live beautifully.
// //           </p>

// //           <span className="h-px w-10 bg-[#B99A62]/70" />
// //         </div>

// //         <div className="mt-6 text-center">
// //           <button
// //             type="button"
// //             onClick={() =>
// //               props.go(info ? "/product-line" : "/collection/" + slugify("Pots"))
// //             }
// //             className="inline-flex items-center gap-3 text-[10px] font-semibold tracking-[0.16em] text-[#4B165C]"
// //           >
// //             {info ? "VIEW THE FULL PRODUCT LINE" : "BROWSE BY COLLECTION"}
// //             <ArrowUpRight size={15} />
// //           </button>
// //         </div>
// //       </div>
// //     </section>
// //   );
// // }

// import { useEffect, useMemo, useState } from "react";
// import {
//   ArrowLeft,
//   ArrowUpRight,
//   Search,
//   SlidersHorizontal,
//   X,
// } from "lucide-react";

// import {
//   COLLECTIONS,
//   STORE_PRODUCTS,
//   slugify,
//   type StoreProduct,
// } from "../data/catalog";

// import {
//   Eyebrow,
//   ProductCard,
//   Reveal,
//   type CommerceProps,
// } from "../components/ui";

// /* -------------------------------------------------------------------------- */
// /*  AVAILABILITY                                                              */
// /* -------------------------------------------------------------------------- */

// /**
//  * A product is "available" when it has a name, a photo and is in stock.
//  * Anything else (blank rows, missing photos, sold-out items) is hidden from the
//  * product line, so customers only ever see items they can actually order.
//  * To sell something out, set its stock to 0 in data/catalog.ts.
//  */
// export function isAvailable(p: StoreProduct) {
//   return Boolean(p.name && p.name.trim()) && Boolean(p.image) && p.stock > 0;
// }

// const AVAILABLE_PRODUCTS = STORE_PRODUCTS.filter(isAvailable);

// /* -------------------------------------------------------------------------- */
// /*  CLASSES                                                                   */
// /*  The catalogue categories are too broad (most items sit under              */
// /*  "Self-care Basics"), so the product line groups items into these          */
// /*  classes by product name instead.                                          */
// /* -------------------------------------------------------------------------- */

// type ShopClass = { key: string; name: string; blurb: string };

// /** Display order of the classes on the page. */
// const SHOP_CLASSES: ShopClass[] = [
//   {
//     key: "skin",
//     name: "Skincare",
//     blurb: "Masks, toners, cleansers, serums and creams for a softer glow.",
//   },
//   {
//     key: "body",
//     name: "Bath & Body",
//     blurb: "Washes, scrubs, foot care and everyday bath rituals.",
//   },
//   {
//     key: "hair",
//     name: "Hair Care & Accessories",
//     blurb: "Bonnets, combs, oils and the little things that keep hair happy.",
//   },
//   {
//     key: "makeup",
//     name: "Makeup & Lashes",
//     blurb: "Glosses, lashes, liners and finishing touches.",
//   },
//   {
//     key: "candles",
//     name: "Candles",
//     blurb: "Light the mood, slow the evening.",
//   },
//   {
//     key: "fragrance",
//     name: "Home Fragrance & Diffusers",
//     blurb: "Room sprays, diffusers, oils and incense for a home that smells like you.",
//   },
//   {
//     key: "home",
//     name: "Home & Decor",
//     blurb: "Little details, lived in beautifully.",
//   },
//   {
//     key: "tea",
//     name: "Tea, Coffee & Treats",
//     blurb: "A warm cup for the slow moments.",
//   },
//   {
//     key: "books",
//     name: "Books & Journals",
//     blurb: "A little inspiration for a softer everyday.",
//   },
// ];

// /** First matching rule wins, so the order matters. Anything unmatched goes to "home". */
// const CLASS_RULES: [string, RegExp][] = [
//   ["candles", /candle|flickering flame|aroma di rogito|bougie|calabash/i],
//   ["tea", /\b(tea|coffee|frappe|sweetener|mokate|twinings|loyd)\b/i],
//   ["books", /\b(journal|book|sketch)\b/i],
//   [
//     "makeup",
//     /lip ?gloss|glassy gloss|\bgloss\b|eyeliner|eyelash|lashes|press-on|nails|setting spray|makeup spray|blossomakeup/i,
//   ],
//   ["body", /hair & body fragrance/i],
//   ["skin", /facial towel|makeup remover/i],
//   [
//     "fragrance",
//     /fragranc|diffuser|room spray|air freshener|incense|fragrant disc|essential oil|lime oil|perfume oil|aroma/i,
//   ],
//   [
//     "hair",
//     /\bhair\b|bonnet|comb\b|brush|keratin|argan|olive oil|headband/i,
//   ],
//   ["body", /dr\.? ?teal|urea repair|oil gel/i],
//   [
//     "body",
//     /body|foot|socks|toes|hand balm|deodorant|bath|soap|razor|towel|cottonelle|scrub|crystals/i,
//   ],
//   [
//     "skin",
//     /mask|toner|serum|cleanser|cleansing balm|cream|creame|moisturi[sz]er|sunscreen|sun protection|\bsun\b|pore pad|\bpad\b|pimple|facial|lip treatment|ceramide|jelly|collagen|niacinamide|azelaic|kojic|vitamin c|eucerin|la ?roche|auva|\banua\b|joseon|\bboj\b|medicube|\btila\b/i,
//   ],
// ];

// function classKeyOf(p: StoreProduct): string {
//   const name = p.name.trim();
//   for (const [key, re] of CLASS_RULES) {
//     if (re.test(name)) return key;
//   }
//   return "home";
// }

// /**
//  * Category pages (/product-line/<slug>), used by the header links and the Featured
//  * Collections cards. Each page shows only the products of its own class.
//  * Unknown slugs show the full product line.
//  */
// const GROUPS: Record<
//   string,
//   { eyebrow: string; title: string; italic: string; blurb: string; classes: string[] }
// > = {
//   skincare: {
//     eyebrow: "SHOP SKINCARE",
//     title: "Skincare",
//     italic: "Collection.",
//     blurb: "Every skincare piece that is available right now: masks, toners, cleansers, serums, creams and sun care.",
//     classes: ["skin"],
//   },
//   "bath-body": {
//     eyebrow: "SHOP BATH & BODY",
//     title: "Bath &",
//     italic: "Body.",
//     blurb: "Washes, scrubs, lotions, foot care and everyday bath rituals.",
//     classes: ["body"],
//   },
//   "hair-care": {
//     eyebrow: "SHOP HAIR CARE",
//     title: "Hair Care &",
//     italic: "Accessories.",
//     blurb: "Bonnets, combs, oils and the little things that keep hair happy.",
//     classes: ["hair"],
//   },
//   makeup: {
//     eyebrow: "SHOP MAKEUP",
//     title: "Makeup &",
//     italic: "Lashes.",
//     blurb: "Glosses, lashes, liners and finishing touches.",
//     classes: ["makeup"],
//   },
//   candles: {
//     eyebrow: "SHOP CANDLES",
//     title: "Candles",
//     italic: "Collection.",
//     blurb: "Scented, soy and everyday candles. Light the mood, slow the evening.",
//     classes: ["candles"],
//   },
//   "home-fragrance": {
//     eyebrow: "SHOP HOME FRAGRANCE",
//     title: "Home Fragrance",
//     italic: "& Diffusers.",
//     blurb: "Room sprays, diffusers, oils and incense for a home that smells like you.",
//     classes: ["fragrance"],
//   },
//   "home-decor": {
//     eyebrow: "SHOP HOME & DECOR",
//     title: "Home & Decor",
//     italic: "Collection.",
//     blurb: "Little details, lived in beautifully: mirrors, boxes, wall art and home essentials.",
//     classes: ["home"],
//   },
//   "tea-coffee": {
//     eyebrow: "SHOP TEA & COFFEE",
//     title: "Tea, Coffee",
//     italic: "& Treats.",
//     blurb: "A warm cup for the slow moments.",
//     classes: ["tea"],
//   },
//   books: {
//     eyebrow: "SHOP BOOKS",
//     title: "Books &",
//     italic: "Journals.",
//     blurb: "Books and journals for slow mornings and quiet evenings.",
//     classes: ["books"],
//   },
// };

// /** Page slug for each class (the inverse of GROUPS). */
// const SLUG_BY_CLASS: Record<string, string> = Object.fromEntries(
//   Object.entries(GROUPS).map(([slug, g]) => [g.classes[0], slug]),
// );

// const CLASS_BY_ID = new Map<number, string>(
//   AVAILABLE_PRODUCTS.map((p) => [p.id, classKeyOf(p)]),
// );

// const CLASS_NAME: Record<string, string> = Object.fromEntries(
//   SHOP_CLASSES.map((c) => [c.key, c.name]),
// );

// /**
//  * The real product-line collections, each with only its own available products.
//  * Used by the Featured Collections section on the home page.
//  */
// export function getShopCollections() {
//   return SHOP_CLASSES.map((c) => ({
//     key: c.key,
//     slug: SLUG_BY_CLASS[c.key],
//     name: c.name,
//     blurb: c.blurb,
//     items: AVAILABLE_PRODUCTS.filter((p) => CLASS_BY_ID.get(p.id) === c.key),
//   })).filter((c) => c.items.length > 0 && c.slug);
// }

// /* -------------------------------------------------------------------------- */
// /*  SEARCH (used by the header search box and the search results page)        */
// /* -------------------------------------------------------------------------- */

// /** Every available product whose name, category or class contains all the typed words. */
// export function searchProducts(query: string): StoreProduct[] {
//   const terms = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
//   if (terms.length === 0) return [];

//   const phrase = terms.join(" ");
//   const scored: { product: StoreProduct; score: number; order: number }[] = [];

//   AVAILABLE_PRODUCTS.forEach((product, order) => {
//     const name = product.name.trim().toLowerCase();
//     const category =
//       product.category === "Self-care Basics" ? "" : product.category;
//     const haystack = `${name} ${category} ${
//       CLASS_NAME[CLASS_BY_ID.get(product.id) ?? "home"]
//     }`.toLowerCase();

//     if (!terms.every((term) => haystack.includes(term))) return;

//     // Best matches first: name starts with it, name contains it, then the rest.
//     const score = name.startsWith(phrase) ? 0 : name.includes(phrase) ? 1 : 2;
//     scored.push({ product, score, order });
//   });

//   return scored
//     .sort((a, b) => a.score - b.score || a.order - b.order)
//     .map((item) => item.product);
// }

// /* -------------------------------------------------------------------------- */
// /*  SHARED BITS                                                               */
// /* -------------------------------------------------------------------------- */

// type Sort = "featured" | "low" | "high" | "az";

// // 6 rows x 4 per row (used by the single-category grid)
// const INITIAL_VISIBLE = 24;

// // Items shown per class before "See all" (2 rows of 4 on desktop)
// const PER_CLASS_VISIBLE = 8;

// const PRICE_BANDS: [string, number, number][] = [
//   ["Any price", 0, Infinity],
//   ["Under ₦10,000", 0, 10000],
//   ["₦10,000 – ₦20,000", 10000, 20000],
//   ["₦20,000 – ₦40,000", 20000, 40000],
//   ["Over ₦40,000", 40000, Infinity],
// ];

// const SELECT_CLASS =
//   "min-h-12 border border-[#D8C8B7] bg-[#F7F2EA] px-4 text-xs text-[#5A4037] outline-none transition-colors focus:border-[#4B165C]";

// const GRID_CLASS =
//   "grid grid-cols-2 gap-x-3 gap-y-10 sm:gap-x-5 sm:gap-y-14 lg:grid-cols-4";

// function sortList(list: StoreProduct[], sort: Sort) {
//   if (sort === "low") return [...list].sort((a, b) => a.price - b.price);
//   if (sort === "high") return [...list].sort((a, b) => b.price - a.price);
//   if (sort === "az") return [...list].sort((a, b) => a.name.localeCompare(b.name));
//   return list;
// }

// /* -------------------------------------------------------------------------- */
// /*  FilterableGrid — flat grid, used by every collection page                 */
// /* -------------------------------------------------------------------------- */

// /** Searchable, filterable, sortable grid. Used by every collection page. */
// export function FilterableGrid({
//   fixedCategory,
//   onAddToBag,
//   saved,
//   onToggleSaved,
//   go,
// }: CommerceProps & { fixedCategory?: string }) {
//   const [q, setQ] = useState("");
//   const [cat, setCat] = useState(fixedCategory ?? "All");
//   const [sort, setSort] = useState<Sort>("featured");
//   const [band, setBand] = useState(0);
//   const [onlyNew, setOnlyNew] = useState(false);
//   const [showAll, setShowAll] = useState(false);

//   const results = useMemo(() => {
//     const term = q.trim().toLowerCase();
//     const [, lo, hi] = PRICE_BANDS[band];

//     const list = AVAILABLE_PRODUCTS.filter((p) => {
//       if (fixedCategory && p.category !== fixedCategory) return false;
//       if (!fixedCategory && cat !== "All" && p.category !== cat) return false;

//       if (
//         term &&
//         !`${p.name} ${p.category} ${p.tag ?? ""}`.toLowerCase().includes(term)
//       ) {
//         return false;
//       }

//       if (p.price < lo || p.price >= hi) return false;
//       if (onlyNew && p.tag !== "NEW") return false;

//       return true;
//     });

//     return sortList(list, sort);
//   }, [q, cat, sort, band, onlyNew, fixedCategory]);

//   // Go back to the first 24 whenever the filters change.
//   useEffect(() => {
//     setShowAll(false);
//   }, [q, cat, sort, band, onlyNew, fixedCategory]);

//   const displayed = showAll ? results : results.slice(0, INITIAL_VISIBLE);
//   const hiddenCount = results.length - displayed.length;

//   const hasFilters =
//     q ||
//     (!fixedCategory && cat !== "All") ||
//     band !== 0 ||
//     onlyNew ||
//     sort !== "featured";

//   function reset() {
//     setQ("");
//     setCat(fixedCategory ?? "All");
//     setSort("featured");
//     setBand(0);
//     setOnlyNew(false);
//     setShowAll(false);
//   }

//   return (
//     <div>
//       <div className="border-y border-[#E6D9CA] py-6">
//         <div className="flex flex-col gap-4 lg:flex-row lg:items-center">
//           <label className="relative flex-1">
//             <span className="sr-only">Search products</span>

//             <Search
//               size={18}
//               className="absolute left-4 top-1/2 -translate-y-1/2 text-[#9A8061]"
//             />

//             <input
//               type="search"
//               value={q}
//               onChange={(e) => setQ(e.target.value)}
//               placeholder="Search skincare, candles, hair, fragrance…"
//               className="min-h-12 w-full border border-[#D8C8B7] bg-[#F7F2EA] pl-11 pr-4 text-sm text-[#5A4037] outline-none transition-all placeholder:text-[#98877D] focus:border-[#4B165C] focus:ring-2 focus:ring-[#4B165C]/10"
//             />
//           </label>

//           <div className="flex flex-wrap items-center gap-3">
//             <SlidersHorizontal
//               size={17}
//               className="hidden text-[#9A8061] sm:block"
//             />

//             <select
//               aria-label="Price"
//               value={band}
//               onChange={(e) => setBand(Number(e.target.value))}
//               className={SELECT_CLASS}
//             >
//               {PRICE_BANDS.map(([label], i) => (
//                 <option key={label} value={i}>
//                   {label}
//                 </option>
//               ))}
//             </select>

//             <select
//               aria-label="Sort"
//               value={sort}
//               onChange={(e) => setSort(e.target.value as Sort)}
//               className={SELECT_CLASS}
//             >
//               <option value="featured">Featured</option>
//               <option value="low">Price: low to high</option>
//               <option value="high">Price: high to low</option>
//               <option value="az">Name: A to Z</option>
//             </select>

//             <button
//               type="button"
//               aria-pressed={onlyNew}
//               onClick={() => setOnlyNew((v) => !v)}
//               className={`min-h-12 border px-5 text-[10px] font-semibold tracking-[0.14em] transition-all duration-300 ${
//                 onlyNew
//                   ? "border-[#4B165C] bg-[#4B165C] text-[#F7F2EA]"
//                   : "border-[#D8C8B7] text-[#6D594D] hover:border-[#4B165C] hover:text-[#4B165C]"
//               }`}
//             >
//               NEW IN
//             </button>
//           </div>
//         </div>

//         {!fixedCategory && (
//           <div className="mt-5 flex flex-wrap gap-2">
//             {["All", ...COLLECTIONS.map((c) => c.name)].map((name) => (
//               <button
//                 key={name}
//                 type="button"
//                 onClick={() => setCat(name)}
//                 aria-pressed={cat === name}
//                 className={`rounded-full border px-4 py-2.5 text-[10px] transition-all duration-300 sm:text-xs ${
//                   cat === name
//                     ? "border-[#4B165C] bg-[#4B165C] text-[#F7F2EA] shadow-md"
//                     : "border-[#CDBBAA] bg-[#F7F2EA]/60 text-[#6D594D] hover:border-[#4B165C] hover:text-[#4B165C]"
//                 }`}
//               >
//                 {name}
//               </button>
//             ))}
//           </div>
//         )}
//       </div>

//       <div className="flex items-center justify-between py-5 text-xs text-[#89766A]">
//         <p>
//           Showing{" "}
//           <span className="font-semibold text-[#4B165C]">
//             {displayed.length}
//           </span>{" "}
//           of{" "}
//           <span className="font-semibold text-[#4B165C]">
//             {results.length}
//           </span>{" "}
//           lovely {results.length === 1 ? "find" : "finds"}
//         </p>

//         {hasFilters && (
//           <button
//             type="button"
//             onClick={reset}
//             className="flex items-center gap-1.5 text-[#4B165C] underline underline-offset-4"
//           >
//             <X size={13} />
//             Clear filters
//           </button>
//         )}
//       </div>

//       {results.length === 0 ? (
//         <div className="py-20 text-center">
//           <p className="font-serif text-3xl italic text-[#4B165C]">
//             Nothing quite like that, yet.
//           </p>

//           <p className="mt-3 text-sm text-[#89766A]">
//             Try another word or clear your filters.
//           </p>

//           <button
//             type="button"
//             onClick={reset}
//             className="mt-7 border border-[#4B165C] px-7 py-4 text-[10px] font-semibold tracking-[0.15em] text-[#4B165C] hover:bg-[#4B165C] hover:text-[#F7F2EA]"
//           >
//             CLEAR FILTERS
//           </button>
//         </div>
//       ) : (
//         <>
//           <div className={GRID_CLASS}>
//             {displayed.map((p, i) => (
//               <Reveal key={p.id} delay={(i % 4) * 90}>
//                 <ProductCard
//                   product={p}
//                   variant="overlay"
//                   onAddToBag={onAddToBag}
//                   isSaved={saved.includes(p.id)}
//                   onToggleSaved={onToggleSaved}
//                   go={go}
//                 />
//               </Reveal>
//             ))}
//           </div>

//           {hiddenCount > 0 && (
//             <div className="mt-14 flex justify-center">
//               <button
//                 type="button"
//                 onClick={() => setShowAll(true)}
//                 className="group inline-flex items-center gap-4 border border-[#4B165C] px-9 py-4 text-[10px] font-semibold tracking-[0.16em] text-[#4B165C] transition-all duration-300 hover:bg-[#4B165C] hover:text-[#F7F2EA]"
//               >
//                 SEE MORE ({hiddenCount})
//                 <ArrowUpRight
//                   size={15}
//                   className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
//                 />
//               </button>
//             </div>
//           )}
//         </>
//       )}
//     </div>
//   );
// }

// /* -------------------------------------------------------------------------- */
// /*  ClassifiedProductLine — the full product line, arranged in classes        */
// /* -------------------------------------------------------------------------- */

// function ClassifiedProductLine({
//   onAddToBag,
//   saved,
//   onToggleSaved,
//   go,
//   classes,
// }: CommerceProps & { classes?: string[] }) {
//   const [q, setQ] = useState("");
//   const [activeClass, setActiveClass] = useState("All");
//   const [sort, setSort] = useState<Sort>("featured");
//   const [band, setBand] = useState(0);
//   const [onlyNew, setOnlyNew] = useState(false);
//   const [expanded, setExpanded] = useState<string[]>([]);

//   // Available items that match the search, price and "new in" filters.
//   const filtered = useMemo(() => {
//     const term = q.trim().toLowerCase();
//     const [, lo, hi] = PRICE_BANDS[band];

//     return AVAILABLE_PRODUCTS.filter((p) => {
//       if (classes && !classes.includes(CLASS_BY_ID.get(p.id) ?? "home")) {
//         return false;
//       }

//       if (
//         term &&
//         !`${p.name} ${p.category} ${p.tag ?? ""} ${
//           CLASS_NAME[CLASS_BY_ID.get(p.id) ?? "home"]
//         }`
//           .toLowerCase()
//           .includes(term)
//       ) {
//         return false;
//       }

//       if (p.price < lo || p.price >= hi) return false;
//       if (onlyNew && p.tag !== "NEW") return false;

//       return true;
//     });
//   }, [q, band, onlyNew, classes]);

//   // One section per class, each sorted on its own.
//   const sections = useMemo(
//     () =>
//       SHOP_CLASSES.map((c) => ({
//         ...c,
//         items: sortList(
//           filtered.filter((p) => CLASS_BY_ID.get(p.id) === c.key),
//           sort,
//         ),
//       })).filter((s) => s.items.length > 0),
//     [filtered, sort],
//   );

//   const total = sections.reduce((sum, s) => sum + s.items.length, 0);

//   // If the chosen class has no results any more, fall back to showing everything.
//   const classIsEmpty =
//     activeClass !== "All" && !sections.some((s) => s.key === activeClass);

//   useEffect(() => {
//     if (classIsEmpty) setActiveClass("All");
//   }, [classIsEmpty]);

//   const visibleSections =
//     activeClass === "All"
//       ? sections
//       : sections.filter((s) => s.key === activeClass);

//   const hasFilters =
//     q !== "" ||
//     activeClass !== "All" ||
//     band !== 0 ||
//     onlyNew ||
//     sort !== "featured";

//   function reset() {
//     setQ("");
//     setActiveClass("All");
//     setSort("featured");
//     setBand(0);
//     setOnlyNew(false);
//     setExpanded([]);
//   }

//   function toggleExpanded(key: string) {
//     setExpanded((current) =>
//       current.includes(key)
//         ? current.filter((k) => k !== key)
//         : [...current, key],
//     );
//   }

//   const chipClass = (active: boolean) =>
//     `shrink-0 rounded-full border px-4 py-2.5 text-[10px] transition-all duration-300 sm:text-xs ${
//       active
//         ? "border-[#4B165C] bg-[#4B165C] text-[#F7F2EA] shadow-md"
//         : "border-[#CDBBAA] bg-[#F7F2EA]/80 text-[#6D594D] hover:border-[#4B165C] hover:text-[#4B165C]"
//     }`;

//   return (
//     <div>
//       {/* SEARCH + FILTERS */}
//       <div className="border-t border-[#E6D9CA] py-6">
//         <div className="flex flex-col gap-4 lg:flex-row lg:items-center">
//           <label className="relative flex-1">
//             <span className="sr-only">Search products</span>

//             <Search
//               size={18}
//               className="absolute left-4 top-1/2 -translate-y-1/2 text-[#9A8061]"
//             />

//             <input
//               type="search"
//               value={q}
//               onChange={(e) => setQ(e.target.value)}
//               placeholder="Search skincare, candles, hair, fragrance…"
//               className="min-h-12 w-full border border-[#D8C8B7] bg-[#F7F2EA] pl-11 pr-4 text-sm text-[#5A4037] outline-none transition-all placeholder:text-[#98877D] focus:border-[#4B165C] focus:ring-2 focus:ring-[#4B165C]/10"
//             />
//           </label>

//           <div className="flex flex-wrap items-center gap-3">
//             <SlidersHorizontal
//               size={17}
//               className="hidden text-[#9A8061] sm:block"
//             />

//             <select
//               aria-label="Price"
//               value={band}
//               onChange={(e) => setBand(Number(e.target.value))}
//               className={SELECT_CLASS}
//             >
//               {PRICE_BANDS.map(([label], i) => (
//                 <option key={label} value={i}>
//                   {label}
//                 </option>
//               ))}
//             </select>

//             <select
//               aria-label="Sort"
//               value={sort}
//               onChange={(e) => setSort(e.target.value as Sort)}
//               className={SELECT_CLASS}
//             >
//               <option value="featured">Featured</option>
//               <option value="low">Price: low to high</option>
//               <option value="high">Price: high to low</option>
//               <option value="az">Name: A to Z</option>
//             </select>

//             <button
//               type="button"
//               aria-pressed={onlyNew}
//               onClick={() => setOnlyNew((v) => !v)}
//               className={`min-h-12 border px-5 text-[10px] font-semibold tracking-[0.14em] transition-all duration-300 ${
//                 onlyNew
//                   ? "border-[#4B165C] bg-[#4B165C] text-[#F7F2EA]"
//                   : "border-[#D8C8B7] text-[#6D594D] hover:border-[#4B165C] hover:text-[#4B165C]"
//               }`}
//             >
//               NEW IN
//             </button>
//           </div>
//         </div>
//       </div>

//       {/* CLASS CHIPS (stay under the header while scrolling) */}
//       {(!classes || classes.length > 1) && (
//       <div className="sticky top-[76px] z-30 -mx-5 border-y border-[#E6D9CA] bg-[#EFE6DC]/95 px-5 py-3 backdrop-blur-md sm:top-[94px] sm:-mx-10 sm:px-10 lg:top-[108px]">
//         <div
//           className="flex gap-2 overflow-x-auto pb-1"
//           style={{ scrollbarWidth: "none" }}
//         >
//           <button
//             type="button"
//             onClick={() => setActiveClass("All")}
//             aria-pressed={activeClass === "All"}
//             className={chipClass(activeClass === "All")}
//           >
//             All ({total})
//           </button>

//           {sections.map((s) => (
//             <button
//               key={s.key}
//               type="button"
//               onClick={() => setActiveClass(s.key)}
//               aria-pressed={activeClass === s.key}
//               className={chipClass(activeClass === s.key)}
//             >
//               {s.name} ({s.items.length})
//             </button>
//           ))}
//         </div>
//       </div>
//       )}

//       <div className="flex items-center justify-between py-5 text-xs text-[#89766A]">
//         <p>
//           <span className="font-semibold text-[#4B165C]">{total}</span> lovely{" "}
//           {total === 1 ? "find" : "finds"} in{" "}
//           <span className="font-semibold text-[#4B165C]">
//             {visibleSections.length}
//           </span>{" "}
//           {visibleSections.length === 1 ? "collection" : "collections"}
//         </p>

//         {hasFilters && (
//           <button
//             type="button"
//             onClick={reset}
//             className="flex items-center gap-1.5 text-[#4B165C] underline underline-offset-4"
//           >
//             <X size={13} />
//             Clear filters
//           </button>
//         )}
//       </div>

//       {/* SECTIONS */}
//       {total === 0 ? (
//         <div className="py-20 text-center">
//           <p className="font-serif text-3xl italic text-[#4B165C]">
//             Nothing quite like that, yet.
//           </p>

//           <p className="mt-3 text-sm text-[#89766A]">
//             Try another word or clear your filters.
//           </p>

//           <button
//             type="button"
//             onClick={reset}
//             className="mt-7 border border-[#4B165C] px-7 py-4 text-[10px] font-semibold tracking-[0.15em] text-[#4B165C] hover:bg-[#4B165C] hover:text-[#F7F2EA]"
//           >
//             CLEAR FILTERS
//           </button>
//         </div>
//       ) : (
//         <div className="space-y-20 sm:space-y-28">
//           {visibleSections.map((section, sectionIndex) => {
//             // Category pages and a single chosen class always show everything.
//             const showEverything =
//               Boolean(classes) ||
//               activeClass !== "All" ||
//               expanded.includes(section.key);

//             const shown = showEverything
//               ? section.items
//               : section.items.slice(0, PER_CLASS_VISIBLE);

//             const hidden = section.items.length - shown.length;

//             return (
//               <section
//                 key={section.key}
//                 id={`class-${section.key}`}
//                 aria-labelledby={`class-title-${section.key}`}
//                 className="scroll-mt-52"
//               >
//                 <Reveal direction="none">
//                   <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
//                     <div className="max-w-2xl">
//                       <p className="text-[9px] font-medium tracking-[0.24em] text-[#7D8768] sm:text-[10px]">
//                         {String(sectionIndex + 1).padStart(2, "0")} —{" "}
//                         {section.items.length}{" "}
//                         {section.items.length === 1 ? "PIECE" : "PIECES"}
//                       </p>

//                       <h2
//                         id={`class-title-${section.key}`}
//                         className="mt-3 font-serif text-3xl leading-[1.1] tracking-[-0.04em] text-[#4B165C] sm:text-4xl"
//                       >
//                         {section.name}
//                       </h2>

//                       <p className="mt-3 text-sm leading-7 text-[#7A685E]">
//                         {section.blurb}
//                       </p>
//                     </div>

//                     {!classes &&
//                       activeClass === "All" &&
//                       section.items.length > PER_CLASS_VISIBLE && (
//                         <button
//                           type="button"
//                           onClick={() => toggleExpanded(section.key)}
//                           className="group inline-flex items-center gap-3 self-start border-b border-[#B99A62] pb-2 text-[10px] font-semibold tracking-[0.17em] text-[#4B165C] transition-colors hover:text-[#7D8768] sm:self-auto"
//                         >
//                           {showEverything
//                             ? "SHOW LESS"
//                             : `SEE ALL ${section.items.length}`}
//                           <ArrowUpRight
//                             size={15}
//                             className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
//                           />
//                         </button>
//                       )}
//                   </div>
//                 </Reveal>

//                 <div className="mb-8 mt-6 h-px w-full bg-gradient-to-r from-[#B99A62]/70 via-[#D8C8B7] to-transparent sm:mb-10" />

//                 <div className={GRID_CLASS}>
//                   {shown.map((p, i) => (
//                     <Reveal key={p.id} delay={(i % 4) * 90}>
//                       <ProductCard
//                         product={p}
//                         variant="overlay"
//                         onAddToBag={onAddToBag}
//                         isSaved={saved.includes(p.id)}
//                         onToggleSaved={onToggleSaved}
//                         go={go}
//                       />
//                     </Reveal>
//                   ))}
//                 </div>

//                 {hidden > 0 && (
//                   <div className="mt-12 flex justify-center">
//                     <button
//                       type="button"
//                       onClick={() => toggleExpanded(section.key)}
//                       className="group inline-flex items-center gap-4 border border-[#4B165C] px-9 py-4 text-[10px] font-semibold tracking-[0.16em] text-[#4B165C] transition-all duration-300 hover:bg-[#4B165C] hover:text-[#F7F2EA]"
//                     >
//                       SEE ALL {section.name.toUpperCase()} ({hidden} MORE)
//                       <ArrowUpRight
//                         size={15}
//                         className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
//                       />
//                     </button>
//                   </div>
//                 )}
//               </section>
//             );
//           })}
//         </div>
//       )}
//     </div>
//   );
// }

// /* -------------------------------------------------------------------------- */
// /*  SEARCH RESULTS PAGE  (/search?q=...)                                      */
// /* -------------------------------------------------------------------------- */

// export function SearchResultsPage({
//   query,
//   onAddToBag,
//   saved,
//   onToggleSaved,
//   go,
// }: CommerceProps & { query: string }) {
//   const [sort, setSort] = useState<Sort>("featured");
//   const [band, setBand] = useState(0);
//   const [activeClass, setActiveClass] = useState("All");

//   const matches = useMemo(() => searchProducts(query), [query]);

//   // Price filter first, so the class counts always match what will be shown.
//   const inBand = useMemo(() => {
//     const [, lo, hi] = PRICE_BANDS[band];
//     return matches.filter((p) => p.price >= lo && p.price < hi);
//   }, [matches, band]);

//   const classCounts = SHOP_CLASSES.map((c) => ({
//     ...c,
//     count: inBand.filter((p) => CLASS_BY_ID.get(p.id) === c.key).length,
//   })).filter((c) => c.count > 0);

//   const effectiveClass = classCounts.some((c) => c.key === activeClass)
//     ? activeClass
//     : "All";

//   const results = useMemo(() => {
//     const list =
//       effectiveClass === "All"
//         ? inBand
//         : inBand.filter((p) => CLASS_BY_ID.get(p.id) === effectiveClass);

//     // "Featured" keeps the best-match order from the search.
//     return sortList(list, sort);
//   }, [inBand, effectiveClass, sort]);

//   const trimmed = query.trim();

//   const chipClass = (active: boolean) =>
//     `shrink-0 rounded-full border px-4 py-2.5 text-[10px] transition-all duration-300 sm:text-xs ${
//       active
//         ? "border-[#4B165C] bg-[#4B165C] text-[#F7F2EA] shadow-md"
//         : "border-[#CDBBAA] bg-[#F7F2EA]/80 text-[#6D594D] hover:border-[#4B165C] hover:text-[#4B165C]"
//     }`;

//   const suggestions: [string, string][] = [
//     ["Skincare", "/product-line/skincare"],
//     ["Home & Decor", "/product-line/home-decor"],
//     ["Books", "/product-line/books"],
//     ["Full product line", "/product-line"],
//   ];

//   return (
//     <section className="relative min-h-[70vh] overflow-x-clip bg-[#EFE6DC] px-5 pb-24 pt-36 sm:px-10 sm:pt-44 lg:pb-32">
//       <div className="relative mx-auto max-w-[1500px]">
//         <button
//           type="button"
//           onClick={() => go("/product-line")}
//           className="group mb-10 inline-flex items-center gap-3 text-[10px] font-semibold tracking-[0.16em] text-[#4B165C] transition-colors duration-300 hover:text-[#9A8061]"
//         >
//           <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[#B99A62]/50 transition-all duration-300 group-hover:border-[#4B165C] group-hover:bg-[#4B165C] group-hover:text-[#F7F2EA]">
//             <ArrowLeft size={15} />
//           </span>
//           BACK TO PRODUCT LINE
//         </button>

//         <Eyebrow>SEARCH RESULTS</Eyebrow>

//         <h1 className="mt-6 font-serif text-4xl leading-[1.1] tracking-[-0.04em] text-[#4B165C] sm:text-5xl lg:text-6xl">
//           {trimmed ? (
//             <>
//               Results for{" "}
//               <em className="break-words text-[#9A8061]">“{trimmed}”</em>
//             </>
//           ) : (
//             <>
//               Search <em className="text-[#9A8061]">the store.</em>
//             </>
//           )}
//         </h1>

//         {trimmed && (
//           <p className="mt-5 text-sm text-[#7A685E]">
//             <span className="font-semibold text-[#4B165C]">{matches.length}</span>{" "}
//             {matches.length === 1 ? "product" : "products"} found
//           </p>
//         )}

//         {matches.length > 0 && (
//           <>
//             <div className="mt-10 border-t border-[#E6D9CA] py-6">
//               <div className="flex flex-wrap items-center gap-3">
//                 <SlidersHorizontal
//                   size={17}
//                   className="hidden text-[#9A8061] sm:block"
//                 />

//                 <select
//                   aria-label="Price"
//                   value={band}
//                   onChange={(e) => setBand(Number(e.target.value))}
//                   className={SELECT_CLASS}
//                 >
//                   {PRICE_BANDS.map(([label], i) => (
//                     <option key={label} value={i}>
//                       {label}
//                     </option>
//                   ))}
//                 </select>

//                 <select
//                   aria-label="Sort"
//                   value={sort}
//                   onChange={(e) => setSort(e.target.value as Sort)}
//                   className={SELECT_CLASS}
//                 >
//                   <option value="featured">Best match</option>
//                   <option value="low">Price: low to high</option>
//                   <option value="high">Price: high to low</option>
//                   <option value="az">Name: A to Z</option>
//                 </select>
//               </div>

//               {classCounts.length > 1 && (
//                 <div className="mt-5 flex flex-wrap gap-2">
//                   <button
//                     type="button"
//                     onClick={() => setActiveClass("All")}
//                     aria-pressed={effectiveClass === "All"}
//                     className={chipClass(effectiveClass === "All")}
//                   >
//                     All ({inBand.length})
//                   </button>

//                   {classCounts.map((c) => (
//                     <button
//                       key={c.key}
//                       type="button"
//                       onClick={() => setActiveClass(c.key)}
//                       aria-pressed={effectiveClass === c.key}
//                       className={chipClass(effectiveClass === c.key)}
//                     >
//                       {c.name} ({c.count})
//                     </button>
//                   ))}
//                 </div>
//               )}
//             </div>

//             {results.length === 0 ? (
//               <div className="py-16 text-center">
//                 <p className="font-serif text-2xl italic text-[#4B165C]">
//                   Nothing in that price range.
//                 </p>
//                 <button
//                   type="button"
//                   onClick={() => setBand(0)}
//                   className="mt-6 border border-[#4B165C] px-7 py-4 text-[10px] font-semibold tracking-[0.15em] text-[#4B165C] hover:bg-[#4B165C] hover:text-[#F7F2EA]"
//                 >
//                   ANY PRICE
//                 </button>
//               </div>
//             ) : (
//               <div className={`mt-4 ${GRID_CLASS}`}>
//                 {results.map((p, i) => (
//                   <Reveal key={p.id} delay={(i % 4) * 90}>
//                     <ProductCard
//                       product={p}
//                       variant="overlay"
//                       onAddToBag={onAddToBag}
//                       isSaved={saved.includes(p.id)}
//                       onToggleSaved={onToggleSaved}
//                       go={go}
//                     />
//                   </Reveal>
//                 ))}
//               </div>
//             )}
//           </>
//         )}

//         {matches.length === 0 && (
//           <div className="mt-14 max-w-xl">
//             <p className="font-serif text-3xl italic text-[#4B165C]">
//               {trimmed ? "We couldn't find a match." : "What are you looking for?"}
//             </p>

//             <p className="mt-4 text-sm leading-7 text-[#7A685E]">
//               {trimmed
//                 ? "Check the spelling, try a shorter word, or browse one of our collections instead."
//                 : "Type a product, brand or category in the search box above, or browse a collection."}
//             </p>

//             <div className="mt-8 flex flex-wrap gap-3">
//               {suggestions.map(([label, path]) => (
//                 <button
//                   key={path}
//                   type="button"
//                   onClick={() => go(path)}
//                   className="inline-flex items-center gap-3 border border-[#4B165C] px-6 py-3.5 text-[10px] font-semibold tracking-[0.15em] text-[#4B165C] transition-all duration-300 hover:bg-[#4B165C] hover:text-[#F7F2EA]"
//                 >
//                   {label.toUpperCase()}
//                   <ArrowUpRight size={14} />
//                 </button>
//               ))}
//             </div>
//           </div>
//         )}
//       </div>
//     </section>
//   );
// }

// /* -------------------------------------------------------------------------- */
// /*  PAGE                                                                      */
// /* -------------------------------------------------------------------------- */

// export default function ProductLinePage({
//   group,
//   ...props
// }: CommerceProps & { group?: string }) {
//   const info = group ? GROUPS[group] : undefined;

//   return (
//     <section className="relative overflow-x-clip bg-[#EFE6DC] px-5 pb-24 pt-36 sm:px-10 sm:pt-44 lg:pb-32">
//       <div className="pointer-events-none absolute -right-40 top-24 h-96 w-96 rounded-full border border-[#B99A62]/20" />

//       <div className="relative mx-auto max-w-[1500px]">
//         {/* Back to Home */}
//         <button
//           type="button"
//           onClick={() => props.go("/")}
//           className="group mb-10 inline-flex items-center gap-3 text-[10px] font-semibold tracking-[0.16em] text-[#4B165C] transition-colors duration-300 hover:text-[#9A8061]"
//         >
//           <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[#B99A62]/50 transition-all duration-300 group-hover:border-[#4B165C] group-hover:bg-[#4B165C] group-hover:text-[#F7F2EA]">
//             <ArrowLeft size={15} />
//           </span>

//           BACK TO HOME
//         </button>

//         <Eyebrow>{info ? info.eyebrow : "THE FULL EDIT"}</Eyebrow>

//         <h1 className="mt-6 font-serif text-5xl leading-[1.05] tracking-[-0.045em] text-[#4B165C] sm:text-6xl lg:text-7xl">
//           {info ? info.title : "The Soft Edit"}
//           <br />
//           <em className="text-[#9A8061]">
//             {info ? info.italic : "Product Line."}
//           </em>
//         </h1>

//         <p className="mt-6 max-w-xl text-sm leading-8 text-[#7A685E] sm:text-base">
//           {info
//             ? info.blurb
//             : "Everything that is available right now, arranged by collection. Hover for the details, tap the heart to save your favourites."}
//         </p>

//         <div className="mt-12">
//           <ClassifiedProductLine {...props} classes={info?.classes} />
//         </div>

//         <div className="mt-20 flex flex-wrap items-center justify-center gap-4 text-center">
//           <span className="h-px w-10 bg-[#B99A62]/70" />

//           <p className="font-serif text-lg italic text-[#7D8768]">
//             Live beautifully.
//           </p>

//           <span className="h-px w-10 bg-[#B99A62]/70" />
//         </div>

//         <div className="mt-6 text-center">
//           <button
//             type="button"
//             onClick={() =>
//               props.go(info ? "/product-line" : "/collection/" + slugify("Pots"))
//             }
//             className="inline-flex items-center gap-3 text-[10px] font-semibold tracking-[0.16em] text-[#4B165C]"
//           >
//             {info ? "VIEW THE FULL PRODUCT LINE" : "BROWSE BY COLLECTION"}
//             <ArrowUpRight size={15} />
//           </button>
//         </div>
//       </div>
//     </section>
//   );
// }// // // // // // import { useMemo, useState } from "react";
// // // // // // import {
// // // // // //   ArrowLeft,
// // // // // //   ArrowUpRight,
// // // // // //   Search,
// // // // // //   SlidersHorizontal,
// // // // // //   X,
// // // // // // } from "lucide-react";

// // // // // // import {
// // // // // //   COLLECTIONS,
// // // // // //   STORE_PRODUCTS,
// // // // // //   slugify,
// // // // // // } from "../data/catalog";

// // // // // // import {
// // // // // //   Eyebrow,
// // // // // //   ProductCard,
// // // // // //   Reveal,
// // // // // //   type CommerceProps,
// // // // // // } from "../components/ui";

// // // // // // type Sort = "featured" | "low" | "high" | "az";

// // // // // // const PRICE_BANDS: [string, number, number][] = [
// // // // // //   ["Any price", 0, Infinity],
// // // // // //   ["Under ₦10,000", 0, 10000],
// // // // // //   ["₦10,000 – ₦20,000", 10000, 20000],
// // // // // //   ["₦20,000 – ₦40,000", 20000, 40000],
// // // // // //   ["Over ₦40,000", 40000, Infinity],
// // // // // // ];

// // // // // // /** Searchable, filterable, sortable grid. Used by the full product line and every collection page. */
// // // // // // export function FilterableGrid({
// // // // // //   fixedCategory,
// // // // // //   onAddToBag,
// // // // // //   saved,
// // // // // //   onToggleSaved,
// // // // // //   go,
// // // // // // }: CommerceProps & { fixedCategory?: string }) {
// // // // // //   const [q, setQ] = useState("");
// // // // // //   const [cat, setCat] = useState(fixedCategory ?? "All");
// // // // // //   const [sort, setSort] = useState<Sort>("featured");
// // // // // //   const [band, setBand] = useState(0);
// // // // // //   const [onlyNew, setOnlyNew] = useState(false);

// // // // // //   const results = useMemo(() => {
// // // // // //     const term = q.trim().toLowerCase();
// // // // // //     const [, lo, hi] = PRICE_BANDS[band];

// // // // // //     let list = STORE_PRODUCTS.filter((p) => {
// // // // // //       if (fixedCategory && p.category !== fixedCategory) return false;
// // // // // //       if (!fixedCategory && cat !== "All" && p.category !== cat) return false;

// // // // // //       if (
// // // // // //         term &&
// // // // // //         !`${p.name} ${p.category} ${p.tag ?? ""}`
// // // // // //           .toLowerCase()
// // // // // //           .includes(term)
// // // // // //       ) {
// // // // // //         return false;
// // // // // //       }

// // // // // //       if (p.price < lo || p.price >= hi) return false;
// // // // // //       if (onlyNew && p.tag !== "NEW") return false;

// // // // // //       return true;
// // // // // //     });

// // // // // //     if (sort === "low") {
// // // // // //       list = [...list].sort((a, b) => a.price - b.price);
// // // // // //     }

// // // // // //     if (sort === "high") {
// // // // // //       list = [...list].sort((a, b) => b.price - a.price);
// // // // // //     }

// // // // // //     if (sort === "az") {
// // // // // //       list = [...list].sort((a, b) => a.name.localeCompare(b.name));
// // // // // //     }

// // // // // //     return list;
// // // // // //   }, [q, cat, sort, band, onlyNew, fixedCategory]);

// // // // // //   const hasFilters =
// // // // // //     q ||
// // // // // //     (!fixedCategory && cat !== "All") ||
// // // // // //     band !== 0 ||
// // // // // //     onlyNew ||
// // // // // //     sort !== "featured";

// // // // // //   function reset() {
// // // // // //     setQ("");
// // // // // //     setCat(fixedCategory ?? "All");
// // // // // //     setSort("featured");
// // // // // //     setBand(0);
// // // // // //     setOnlyNew(false);
// // // // // //   }

// // // // // //   const select =
// // // // // //     "min-h-12 border border-[#D8C8B7] bg-[#F7F2EA] px-4 text-xs text-[#5A4037] outline-none transition-colors focus:border-[#4B165C]";

// // // // // //   return (
// // // // // //     <div>
// // // // // //       <div className="border-y border-[#E6D9CA] py-6">
// // // // // //         <div className="flex flex-col gap-4 lg:flex-row lg:items-center">
// // // // // //           <label className="relative flex-1">
// // // // // //             <span className="sr-only">Search products</span>

// // // // // //             <Search
// // // // // //               size={18}
// // // // // //               className="absolute left-4 top-1/2 -translate-y-1/2 text-[#9A8061]"
// // // // // //             />

// // // // // //             <input
// // // // // //               type="search"
// // // // // //               value={q}
// // // // // //               onChange={(e) => setQ(e.target.value)}
// // // // // //               placeholder="Search pots, bags, mirrors, candles…"
// // // // // //               className="min-h-12 w-full border border-[#D8C8B7] bg-[#F7F2EA] pl-11 pr-4 text-sm text-[#5A4037] outline-none transition-all placeholder:text-[#98877D] focus:border-[#4B165C] focus:ring-2 focus:ring-[#4B165C]/10"
// // // // // //             />
// // // // // //           </label>

// // // // // //           <div className="flex flex-wrap items-center gap-3">
// // // // // //             <SlidersHorizontal
// // // // // //               size={17}
// // // // // //               className="hidden text-[#9A8061] sm:block"
// // // // // //             />

// // // // // //             <select
// // // // // //               aria-label="Price"
// // // // // //               value={band}
// // // // // //               onChange={(e) => setBand(Number(e.target.value))}
// // // // // //               className={select}
// // // // // //             >
// // // // // //               {PRICE_BANDS.map(([label], i) => (
// // // // // //                 <option key={label} value={i}>
// // // // // //                   {label}
// // // // // //                 </option>
// // // // // //               ))}
// // // // // //             </select>

// // // // // //             <select
// // // // // //               aria-label="Sort"
// // // // // //               value={sort}
// // // // // //               onChange={(e) => setSort(e.target.value as Sort)}
// // // // // //               className={select}
// // // // // //             >
// // // // // //               <option value="featured">Featured</option>
// // // // // //               <option value="low">Price: low to high</option>
// // // // // //               <option value="high">Price: high to low</option>
// // // // // //               <option value="az">Name: A to Z</option>
// // // // // //             </select>

// // // // // //             <button
// // // // // //               type="button"
// // // // // //               aria-pressed={onlyNew}
// // // // // //               onClick={() => setOnlyNew((v) => !v)}
// // // // // //               className={`min-h-12 border px-5 text-[10px] font-semibold tracking-[0.14em] transition-all duration-300 ${
// // // // // //                 onlyNew
// // // // // //                   ? "border-[#4B165C] bg-[#4B165C] text-[#F7F2EA]"
// // // // // //                   : "border-[#D8C8B7] text-[#6D594D] hover:border-[#4B165C] hover:text-[#4B165C]"
// // // // // //               }`}
// // // // // //             >
// // // // // //               NEW IN
// // // // // //             </button>
// // // // // //           </div>
// // // // // //         </div>

// // // // // //         {!fixedCategory && (
// // // // // //           <div className="mt-5 flex flex-wrap gap-2">
// // // // // //             {["All", ...COLLECTIONS.map((c) => c.name)].map((name) => (
// // // // // //               <button
// // // // // //                 key={name}
// // // // // //                 type="button"
// // // // // //                 onClick={() => setCat(name)}
// // // // // //                 aria-pressed={cat === name}
// // // // // //                 className={`rounded-full border px-4 py-2.5 text-[10px] transition-all duration-300 sm:text-xs ${
// // // // // //                   cat === name
// // // // // //                     ? "border-[#4B165C] bg-[#4B165C] text-[#F7F2EA] shadow-md"
// // // // // //                     : "border-[#CDBBAA] bg-[#F7F2EA]/60 text-[#6D594D] hover:border-[#4B165C] hover:text-[#4B165C]"
// // // // // //                 }`}
// // // // // //               >
// // // // // //                 {name}
// // // // // //               </button>
// // // // // //             ))}
// // // // // //           </div>
// // // // // //         )}
// // // // // //       </div>

// // // // // //       <div className="flex items-center justify-between py-5 text-xs text-[#89766A]">
// // // // // //         <p>
// // // // // //           Showing{" "}
// // // // // //           <span className="font-semibold text-[#4B165C]">
// // // // // //             {results.length}
// // // // // //           </span>{" "}
// // // // // //           lovely {results.length === 1 ? "find" : "finds"}
// // // // // //         </p>

// // // // // //         {hasFilters && (
// // // // // //           <button
// // // // // //             type="button"
// // // // // //             onClick={reset}
// // // // // //             className="flex items-center gap-1.5 text-[#4B165C] underline underline-offset-4"
// // // // // //           >
// // // // // //             <X size={13} />
// // // // // //             Clear filters
// // // // // //           </button>
// // // // // //         )}
// // // // // //       </div>

// // // // // //       {results.length === 0 ? (
// // // // // //         <div className="py-20 text-center">
// // // // // //           <p className="font-serif text-3xl italic text-[#4B165C]">
// // // // // //             Nothing quite like that, yet.
// // // // // //           </p>

// // // // // //           <p className="mt-3 text-sm text-[#89766A]">
// // // // // //             Try another word or clear your filters.
// // // // // //           </p>

// // // // // //           <button
// // // // // //             type="button"
// // // // // //             onClick={reset}
// // // // // //             className="mt-7 border border-[#4B165C] px-7 py-4 text-[10px] font-semibold tracking-[0.15em] text-[#4B165C] hover:bg-[#4B165C] hover:text-[#F7F2EA]"
// // // // // //           >
// // // // // //             CLEAR FILTERS
// // // // // //           </button>
// // // // // //         </div>
// // // // // //       ) : (
// // // // // //         <div className="grid grid-cols-2 gap-x-3 gap-y-10 sm:gap-x-5 sm:gap-y-14 lg:grid-cols-4">
// // // // // //           {results.map((p, i) => (
// // // // // //             <Reveal key={p.id} delay={(i % 4) * 90}>
// // // // // //               <ProductCard
// // // // // //                 product={p}
// // // // // //                 variant="overlay"
// // // // // //                 onAddToBag={onAddToBag}
// // // // // //                 isSaved={saved.includes(p.id)}
// // // // // //                 onToggleSaved={onToggleSaved}
// // // // // //                 go={go}
// // // // // //               />
// // // // // //             </Reveal>
// // // // // //           ))}
// // // // // //         </div>
// // // // // //       )}
// // // // // //     </div>
// // // // // //   );
// // // // // // }

// // // // // // export default function ProductLinePage(props: CommerceProps) {
// // // // // //   return (
// // // // // //     <section className="relative overflow-hidden bg-[#EFE6DC] px-5 pb-24 pt-36 sm:px-10 sm:pt-44 lg:pb-32">
// // // // // //       <div className="pointer-events-none absolute -right-40 top-24 h-96 w-96 rounded-full border border-[#B99A62]/20" />

// // // // // //       <div className="relative mx-auto max-w-[1500px]">

// // // // // //         {/* Back to Home */}
// // // // // //         <button
// // // // // //           type="button"
// // // // // //           onClick={() => props.go("/")}
// // // // // //           className="group mb-10 inline-flex items-center gap-3 text-[10px] font-semibold tracking-[0.16em] text-[#4B165C] transition-colors duration-300 hover:text-[#9A8061]"
// // // // // //         >
// // // // // //           <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[#B99A62]/50 transition-all duration-300 group-hover:border-[#4B165C] group-hover:bg-[#4B165C] group-hover:text-[#F7F2EA]">
// // // // // //             <ArrowLeft size={15} />
// // // // // //           </span>

// // // // // //           BACK TO HOME
// // // // // //         </button>

// // // // // //         <Eyebrow>THE FULL EDIT</Eyebrow>

// // // // // //         <h1 className="mt-6 font-serif text-5xl leading-[1.05] tracking-[-0.045em] text-[#4B165C] sm:text-6xl lg:text-7xl">
// // // // // //           The Soft Edit
// // // // // //           <br />
// // // // // //           <em className="text-[#9A8061]">Product Line.</em>
// // // // // //         </h1>

// // // // // //         <p className="mt-6 max-w-xl text-sm leading-8 text-[#7A685E] sm:text-base">
// // // // // //           Every piece in the store, in one place. Hover for the details, tap
// // // // // //           the heart to save your favourites.
// // // // // //         </p>

// // // // // //         <div className="mt-12">
// // // // // //           <FilterableGrid {...props} />
// // // // // //         </div>

// // // // // //         <div className="mt-20 flex flex-wrap items-center justify-center gap-4 text-center">
// // // // // //           <span className="h-px w-10 bg-[#B99A62]/70" />

// // // // // //           <p className="font-serif text-lg italic text-[#7D8768]">
// // // // // //             Live beautifully.
// // // // // //           </p>

// // // // // //           <span className="h-px w-10 bg-[#B99A62]/70" />
// // // // // //         </div>

// // // // // //         <div className="mt-6 text-center">
// // // // // //           <button
// // // // // //             type="button"
// // // // // //             onClick={() =>
// // // // // //               props.go("/collection/" + slugify("Candles"))
// // // // // //             }
// // // // // //             className="inline-flex items-center gap-3 text-[10px] font-semibold tracking-[0.16em] text-[#4B165C]"
// // // // // //           >
// // // // // //             BROWSE BY COLLECTION
// // // // // //             <ArrowUpRight size={15} />
// // // // // //           </button>
// // // // // //         </div>
// // // // // //       </div>
// // // // // //     </section>
// // // // // //   );
// // // // // // }

// // // // // import { useMemo, useState } from "react";
// // // // // import {
// // // // //   ArrowLeft,
// // // // //   ArrowUpRight,
// // // // //   Search,
// // // // //   SlidersHorizontal,
// // // // //   X,
// // // // // } from "lucide-react";

// // // // // import {
// // // // //   COLLECTIONS,
// // // // //   STORE_PRODUCTS,
// // // // //   slugify,
// // // // // } from "../data/catalog";

// // // // // import {
// // // // //   Eyebrow,
// // // // //   ProductCard,
// // // // //   Reveal,
// // // // //   type CommerceProps,
// // // // // } from "../components/ui";

// // // // // type Sort = "featured" | "low" | "high" | "az";

// // // // // const INITIAL_VISIBLE_COUNT = 35;

// // // // // const PRICE_BANDS: [string, number, number][] = [
// // // // //   ["Any price", 0, Infinity],
// // // // //   ["Under ₦10,000", 0, 10000],
// // // // //   ["₦10,000 – ₦20,000", 10000, 20000],
// // // // //   ["₦20,000 – ₦40,000", 20000, 40000],
// // // // //   ["Over ₦40,000", 40000, Infinity],
// // // // // ];

// // // // // /** Searchable, filterable, sortable grid. Used by the full product line and every collection page. */
// // // // // export function FilterableGrid({
// // // // //   fixedCategory,
// // // // //   onAddToBag,
// // // // //   saved,
// // // // //   onToggleSaved,
// // // // //   go,
// // // // // }: CommerceProps & { fixedCategory?: string }) {
// // // // //   const [q, setQ] = useState("");
// // // // //   const [cat, setCat] = useState(fixedCategory ?? "All");
// // // // //   const [sort, setSort] = useState<Sort>("featured");
// // // // //   const [band, setBand] = useState(0);
// // // // //   const [onlyNew, setOnlyNew] = useState(false);
// // // // //   const [visibleCount, setVisibleCount] = useState(
// // // // //     INITIAL_VISIBLE_COUNT,
// // // // //   );

// // // // //   const results = useMemo(() => {
// // // // //     const term = q.trim().toLowerCase();
// // // // //     const [, lo, hi] = PRICE_BANDS[band];

// // // // //     let list = STORE_PRODUCTS.filter((p) => {
// // // // //       if (fixedCategory && p.category !== fixedCategory) return false;
// // // // //       if (!fixedCategory && cat !== "All" && p.category !== cat) {
// // // // //         return false;
// // // // //       }

// // // // //       if (
// // // // //         term &&
// // // // //         !`${p.name} ${p.category} ${p.tag ?? ""}`
// // // // //           .toLowerCase()
// // // // //           .includes(term)
// // // // //       ) {
// // // // //         return false;
// // // // //       }

// // // // //       if (p.price < lo || p.price >= hi) return false;
// // // // //       if (onlyNew && p.tag !== "NEW") return false;

// // // // //       return true;
// // // // //     });

// // // // //     if (sort === "low") {
// // // // //       list = [...list].sort((a, b) => a.price - b.price);
// // // // //     }

// // // // //     if (sort === "high") {
// // // // //       list = [...list].sort((a, b) => b.price - a.price);
// // // // //     }

// // // // //     if (sort === "az") {
// // // // //       list = [...list].sort((a, b) => a.name.localeCompare(b.name));
// // // // //     }

// // // // //     return list;
// // // // //   }, [q, cat, sort, band, onlyNew, fixedCategory]);

// // // // //   const visibleResults = results.slice(0, visibleCount);

// // // // //   const hasFilters =
// // // // //     q ||
// // // // //     (!fixedCategory && cat !== "All") ||
// // // // //     band !== 0 ||
// // // // //     onlyNew ||
// // // // //     sort !== "featured";

// // // // //   function reset() {
// // // // //     setQ("");
// // // // //     setCat(fixedCategory ?? "All");
// // // // //     setSort("featured");
// // // // //     setBand(0);
// // // // //     setOnlyNew(false);
// // // // //     setVisibleCount(INITIAL_VISIBLE_COUNT);
// // // // //   }

// // // // //   const select =
// // // // //     "min-h-12 border border-[#D8C8B7] bg-[#F7F2EA] px-4 text-xs text-[#5A4037] outline-none transition-colors focus:border-[#4B165C]";

// // // // //   return (
// // // // //     <div>
// // // // //       <div className="border-y border-[#E6D9CA] py-6">
// // // // //         <div className="flex flex-col gap-4 lg:flex-row lg:items-center">
// // // // //           <label className="relative flex-1">
// // // // //             <span className="sr-only">Search products</span>

// // // // //             <Search
// // // // //               size={18}
// // // // //               className="absolute left-4 top-1/2 -translate-y-1/2 text-[#9A8061]"
// // // // //             />

// // // // //             <input
// // // // //               type="search"
// // // // //               value={q}
// // // // //               onChange={(e) => {
// // // // //                 setQ(e.target.value);
// // // // //                 setVisibleCount(INITIAL_VISIBLE_COUNT);
// // // // //               }}
// // // // //               placeholder="Search pots, bags, mirrors, candles…"
// // // // //               className="min-h-12 w-full border border-[#D8C8B7] bg-[#F7F2EA] pl-11 pr-4 text-sm text-[#5A4037] outline-none transition-all placeholder:text-[#98877D] focus:border-[#4B165C] focus:ring-2 focus:ring-[#4B165C]/10"
// // // // //             />
// // // // //           </label>

// // // // //           <div className="flex flex-wrap items-center gap-3">
// // // // //             <SlidersHorizontal
// // // // //               size={17}
// // // // //               className="hidden text-[#9A8061] sm:block"
// // // // //             />

// // // // //             <select
// // // // //               aria-label="Price"
// // // // //               value={band}
// // // // //               onChange={(e) => {
// // // // //                 setBand(Number(e.target.value));
// // // // //                 setVisibleCount(INITIAL_VISIBLE_COUNT);
// // // // //               }}
// // // // //               className={select}
// // // // //             >
// // // // //               {PRICE_BANDS.map(([label], i) => (
// // // // //                 <option key={label} value={i}>
// // // // //                   {label}
// // // // //                 </option>
// // // // //               ))}
// // // // //             </select>

// // // // //             <select
// // // // //               aria-label="Sort"
// // // // //               value={sort}
// // // // //               onChange={(e) => {
// // // // //                 setSort(e.target.value as Sort);
// // // // //                 setVisibleCount(INITIAL_VISIBLE_COUNT);
// // // // //               }}
// // // // //               className={select}
// // // // //             >
// // // // //               <option value="featured">Featured</option>
// // // // //               <option value="low">Price: low to high</option>
// // // // //               <option value="high">Price: high to low</option>
// // // // //               <option value="az">Name: A to Z</option>
// // // // //             </select>

// // // // //             <button
// // // // //               type="button"
// // // // //               aria-pressed={onlyNew}
// // // // //               onClick={() => {
// // // // //                 setOnlyNew((v) => !v);
// // // // //                 setVisibleCount(INITIAL_VISIBLE_COUNT);
// // // // //               }}
// // // // //               className={`min-h-12 border px-5 text-[10px] font-semibold tracking-[0.14em] transition-all duration-300 ${
// // // // //                 onlyNew
// // // // //                   ? "border-[#4B165C] bg-[#4B165C] text-[#F7F2EA]"
// // // // //                   : "border-[#D8C8B7] text-[#6D594D] hover:border-[#4B165C] hover:text-[#4B165C]"
// // // // //               }`}
// // // // //             >
// // // // //               NEW IN
// // // // //             </button>
// // // // //           </div>
// // // // //         </div>

// // // // //         {!fixedCategory && (
// // // // //           <div className="mt-5 flex flex-wrap gap-2">
// // // // //             {["All", ...COLLECTIONS.map((c) => c.name)].map((name) => (
// // // // //               <button
// // // // //                 key={name}
// // // // //                 type="button"
// // // // //                 onClick={() => {
// // // // //                   setCat(name);
// // // // //                   setVisibleCount(INITIAL_VISIBLE_COUNT);
// // // // //                 }}
// // // // //                 aria-pressed={cat === name}
// // // // //                 className={`rounded-full border px-4 py-2.5 text-[10px] transition-all duration-300 sm:text-xs ${
// // // // //                   cat === name
// // // // //                     ? "border-[#4B165C] bg-[#4B165C] text-[#F7F2EA] shadow-md"
// // // // //                     : "border-[#CDBBAA] bg-[#F7F2EA]/60 text-[#6D594D] hover:border-[#4B165C] hover:text-[#4B165C]"
// // // // //                 }`}
// // // // //               >
// // // // //                 {name}
// // // // //               </button>
// // // // //             ))}
// // // // //           </div>
// // // // //         )}
// // // // //       </div>

// // // // //       <div className="flex items-center justify-between py-5 text-xs text-[#89766A]">
// // // // //         <p>
// // // // //           Showing{" "}
// // // // //           <span className="font-semibold text-[#4B165C]">
// // // // //             {visibleResults.length}
// // // // //           </span>{" "}
// // // // //           of{" "}
// // // // //           <span className="font-semibold text-[#4B165C]">
// // // // //             {results.length}
// // // // //           </span>{" "}
// // // // //           lovely {results.length === 1 ? "find" : "finds"}
// // // // //         </p>

// // // // //         {hasFilters && (
// // // // //           <button
// // // // //             type="button"
// // // // //             onClick={reset}
// // // // //             className="flex items-center gap-1.5 text-[#4B165C] underline underline-offset-4"
// // // // //           >
// // // // //             <X size={13} />
// // // // //             Clear filters
// // // // //           </button>
// // // // //         )}
// // // // //       </div>

// // // // //       {results.length === 0 ? (
// // // // //         <div className="py-20 text-center">
// // // // //           <p className="font-serif text-3xl italic text-[#4B165C]">
// // // // //             Nothing quite like that, yet.
// // // // //           </p>

// // // // //           <p className="mt-3 text-sm text-[#89766A]">
// // // // //             Try another word or clear your filters.
// // // // //           </p>

// // // // //           <button
// // // // //             type="button"
// // // // //             onClick={reset}
// // // // //             className="mt-7 border border-[#4B165C] px-7 py-4 text-[10px] font-semibold tracking-[0.15em] text-[#4B165C] hover:bg-[#4B165C] hover:text-[#F7F2EA]"
// // // // //           >
// // // // //             CLEAR FILTERS
// // // // //           </button>
// // // // //         </div>
// // // // //       ) : (
// // // // //         <>
// // // // //           <div className="grid grid-cols-2 gap-x-3 gap-y-10 sm:gap-x-5 sm:gap-y-14 lg:grid-cols-4">
// // // // //             {visibleResults.map((p, i) => (
// // // // //               <Reveal key={p.id} delay={(i % 4) * 90}>
// // // // //                 <ProductCard
// // // // //                   product={p}
// // // // //                   variant="overlay"
// // // // //                   onAddToBag={onAddToBag}
// // // // //                   isSaved={saved.includes(p.id)}
// // // // //                   onToggleSaved={onToggleSaved}
// // // // //                   go={go}
// // // // //                 />
// // // // //               </Reveal>
// // // // //             ))}
// // // // //           </div>

// // // // //           {results.length > visibleCount && (
// // // // //             <div className="mt-14 flex justify-center">
// // // // //               <button
// // // // //                 type="button"
// // // // //                 onClick={() => setVisibleCount(results.length)}
// // // // //                 className="group inline-flex items-center gap-3 border border-[#4B165C] px-9 py-4 text-[10px] font-semibold tracking-[0.16em] text-[#4B165C] transition-all duration-300 hover:bg-[#4B165C] hover:text-[#F7F2EA]"
// // // // //               >
// // // // //                 SEE MORE
// // // // //                 <ArrowUpRight
// // // // //                   size={15}
// // // // //                   className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
// // // // //                 />
// // // // //               </button>
// // // // //             </div>
// // // // //           )}
// // // // //         </>
// // // // //       )}
// // // // //     </div>
// // // // //   );
// // // // // }

// // // // // export default function ProductLinePage(props: CommerceProps) {
// // // // //   return (
// // // // //     <section className="relative overflow-hidden bg-[#EFE6DC] px-5 pb-24 pt-[100px] sm:px-10 sm:pt-[112px] lg:pb-32">
// // // // //       <div className="pointer-events-none absolute -right-40 top-24 h-96 w-96 rounded-full border border-[#B99A62]/20" />

// // // // //       <div className="relative mx-auto max-w-[1500px]">
// // // // //         {/* Back to Home */}
// // // // //         <button
// // // // //           type="button"
// // // // //           onClick={() => props.go("/")}
// // // // //           className="group mb-10 inline-flex items-center gap-3 text-[10px] font-semibold tracking-[0.16em] text-[#4B165C] transition-colors duration-300 hover:text-[#9A8061]"
// // // // //         >
// // // // //           <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[#B99A62]/50 transition-all duration-300 group-hover:border-[#4B165C] group-hover:bg-[#4B165C] group-hover:text-[#F7F2EA]">
// // // // //             <ArrowLeft size={15} />
// // // // //           </span>

// // // // //           BACK TO HOME
// // // // //         </button>

// // // // //         <Eyebrow>THE FULL EDIT</Eyebrow>

// // // // //         <h1 className="mt-6 font-serif text-5xl leading-[1.05] tracking-[-0.045em] text-[#4B165C] sm:text-6xl lg:text-7xl">
// // // // //           The Soft Edit
// // // // //           <br />
// // // // //           <em className="text-[#9A8061]">Product Line.</em>
// // // // //         </h1>

// // // // //         <p className="mt-6 max-w-xl text-sm leading-8 text-[#7A685E] sm:text-base">
// // // // //           Every piece in the store, in one place. Hover for the details, tap
// // // // //           the heart to save your favourites.
// // // // //         </p>

// // // // //         <div className="mt-12">
// // // // //           <FilterableGrid {...props} />
// // // // //         </div>

// // // // //         <div className="mt-20 flex flex-wrap items-center justify-center gap-4 text-center">
// // // // //           <span className="h-px w-10 bg-[#B99A62]/70" />

// // // // //           <p className="font-serif text-lg italic text-[#7D8768]">
// // // // //             Live beautifully.
// // // // //           </p>

// // // // //           <span className="h-px w-10 bg-[#B99A62]/70" />
// // // // //         </div>

// // // // //         <div className="mt-6 text-center">
// // // // //           <button
// // // // //             type="button"
// // // // //             onClick={() =>
// // // // //               props.go("/collection/" + slugify("Pots"))
// // // // //             }
// // // // //             className="inline-flex items-center gap-3 text-[10px] font-semibold tracking-[0.16em] text-[#4B165C]"
// // // // //           >
// // // // //             BROWSE BY COLLECTION
// // // // //             <ArrowUpRight size={15} />
// // // // //           </button>
// // // // //         </div>
// // // // //       </div>
// // // // //     </section>
// // // // //   );
// // // // // }
// // // // import { useEffect, useMemo, useState } from "react";
// // // // import {
// // // //   ArrowLeft,
// // // //   ArrowUpRight,
// // // //   Search,
// // // //   SlidersHorizontal,
// // // //   X,
// // // // } from "lucide-react";

// // // // import {
// // // //   COLLECTIONS,
// // // //   STORE_PRODUCTS,
// // // //   slugify,
// // // // } from "../data/catalog";

// // // // import {
// // // //   Eyebrow,
// // // //   ProductCard,
// // // //   Reveal,
// // // //   type CommerceProps,
// // // // } from "../components/ui";

// // // // type Sort = "featured" | "low" | "high" | "az";

// // // // // 6 rows x 4 per row
// // // // const INITIAL_VISIBLE = 24;

// // // // const PRICE_BANDS: [string, number, number][] = [
// // // //   ["Any price", 0, Infinity],
// // // //   ["Under ₦10,000", 0, 10000],
// // // //   ["₦10,000 – ₦20,000", 10000, 20000],
// // // //   ["₦20,000 – ₦40,000", 20000, 40000],
// // // //   ["Over ₦40,000", 40000, Infinity],
// // // // ];

// // // // /** Searchable, filterable, sortable grid. Used by the full product line and every collection page. */
// // // // export function FilterableGrid({
// // // //   fixedCategory,
// // // //   onAddToBag,
// // // //   saved,
// // // //   onToggleSaved,
// // // //   go,
// // // // }: CommerceProps & { fixedCategory?: string }) {
// // // //   const [q, setQ] = useState("");
// // // //   const [cat, setCat] = useState(fixedCategory ?? "All");
// // // //   const [sort, setSort] = useState<Sort>("featured");
// // // //   const [band, setBand] = useState(0);
// // // //   const [onlyNew, setOnlyNew] = useState(false);
// // // //   const [showAll, setShowAll] = useState(false);

// // // //   const results = useMemo(() => {
// // // //     const term = q.trim().toLowerCase();
// // // //     const [, lo, hi] = PRICE_BANDS[band];

// // // //     let list = STORE_PRODUCTS.filter((p) => {
// // // //       if (fixedCategory && p.category !== fixedCategory) return false;
// // // //       if (!fixedCategory && cat !== "All" && p.category !== cat) return false;

// // // //       if (
// // // //         term &&
// // // //         !`${p.name} ${p.category} ${p.tag ?? ""}`
// // // //           .toLowerCase()
// // // //           .includes(term)
// // // //       ) {
// // // //         return false;
// // // //       }

// // // //       if (p.price < lo || p.price >= hi) return false;
// // // //       if (onlyNew && p.tag !== "NEW") return false;

// // // //       return true;
// // // //     });

// // // //     if (sort === "low") {
// // // //       list = [...list].sort((a, b) => a.price - b.price);
// // // //     }

// // // //     if (sort === "high") {
// // // //       list = [...list].sort((a, b) => b.price - a.price);
// // // //     }

// // // //     if (sort === "az") {
// // // //       list = [...list].sort((a, b) => a.name.localeCompare(b.name));
// // // //     }

// // // //     return list;
// // // //   }, [q, cat, sort, band, onlyNew, fixedCategory]);

// // // //   // Go back to the first 24 whenever the filters change.
// // // //   useEffect(() => {
// // // //     setShowAll(false);
// // // //   }, [q, cat, sort, band, onlyNew, fixedCategory]);

// // // //   const displayed = showAll ? results : results.slice(0, INITIAL_VISIBLE);
// // // //   const hiddenCount = results.length - displayed.length;

// // // //   const hasFilters =
// // // //     q ||
// // // //     (!fixedCategory && cat !== "All") ||
// // // //     band !== 0 ||
// // // //     onlyNew ||
// // // //     sort !== "featured";

// // // //   function reset() {
// // // //     setQ("");
// // // //     setCat(fixedCategory ?? "All");
// // // //     setSort("featured");
// // // //     setBand(0);
// // // //     setOnlyNew(false);
// // // //     setShowAll(false);
// // // //   }

// // // //   const select =
// // // //     "min-h-12 border border-[#D8C8B7] bg-[#F7F2EA] px-4 text-xs text-[#5A4037] outline-none transition-colors focus:border-[#4B165C]";

// // // //   return (
// // // //     <div>
// // // //       <div className="border-y border-[#E6D9CA] py-6">
// // // //         <div className="flex flex-col gap-4 lg:flex-row lg:items-center">
// // // //           <label className="relative flex-1">
// // // //             <span className="sr-only">Search products</span>

// // // //             <Search
// // // //               size={18}
// // // //               className="absolute left-4 top-1/2 -translate-y-1/2 text-[#9A8061]"
// // // //             />

// // // //             <input
// // // //               type="search"
// // // //               value={q}
// // // //               onChange={(e) => setQ(e.target.value)}
// // // //               placeholder="Search pots, bags, mirrors, candles…"
// // // //               className="min-h-12 w-full border border-[#D8C8B7] bg-[#F7F2EA] pl-11 pr-4 text-sm text-[#5A4037] outline-none transition-all placeholder:text-[#98877D] focus:border-[#4B165C] focus:ring-2 focus:ring-[#4B165C]/10"
// // // //             />
// // // //           </label>

// // // //           <div className="flex flex-wrap items-center gap-3">
// // // //             <SlidersHorizontal
// // // //               size={17}
// // // //               className="hidden text-[#9A8061] sm:block"
// // // //             />

// // // //             <select
// // // //               aria-label="Price"
// // // //               value={band}
// // // //               onChange={(e) => setBand(Number(e.target.value))}
// // // //               className={select}
// // // //             >
// // // //               {PRICE_BANDS.map(([label], i) => (
// // // //                 <option key={label} value={i}>
// // // //                   {label}
// // // //                 </option>
// // // //               ))}
// // // //             </select>

// // // //             <select
// // // //               aria-label="Sort"
// // // //               value={sort}
// // // //               onChange={(e) => setSort(e.target.value as Sort)}
// // // //               className={select}
// // // //             >
// // // //               <option value="featured">Featured</option>
// // // //               <option value="low">Price: low to high</option>
// // // //               <option value="high">Price: high to low</option>
// // // //               <option value="az">Name: A to Z</option>
// // // //             </select>

// // // //             <button
// // // //               type="button"
// // // //               aria-pressed={onlyNew}
// // // //               onClick={() => setOnlyNew((v) => !v)}
// // // //               className={`min-h-12 border px-5 text-[10px] font-semibold tracking-[0.14em] transition-all duration-300 ${
// // // //                 onlyNew
// // // //                   ? "border-[#4B165C] bg-[#4B165C] text-[#F7F2EA]"
// // // //                   : "border-[#D8C8B7] text-[#6D594D] hover:border-[#4B165C] hover:text-[#4B165C]"
// // // //               }`}
// // // //             >
// // // //               NEW IN
// // // //             </button>
// // // //           </div>
// // // //         </div>

// // // //         {!fixedCategory && (
// // // //           <div className="mt-5 flex flex-wrap gap-2">
// // // //             {["All", ...COLLECTIONS.map((c) => c.name)].map((name) => (
// // // //               <button
// // // //                 key={name}
// // // //                 type="button"
// // // //                 onClick={() => setCat(name)}
// // // //                 aria-pressed={cat === name}
// // // //                 className={`rounded-full border px-4 py-2.5 text-[10px] transition-all duration-300 sm:text-xs ${
// // // //                   cat === name
// // // //                     ? "border-[#4B165C] bg-[#4B165C] text-[#F7F2EA] shadow-md"
// // // //                     : "border-[#CDBBAA] bg-[#F7F2EA]/60 text-[#6D594D] hover:border-[#4B165C] hover:text-[#4B165C]"
// // // //                 }`}
// // // //               >
// // // //                 {name}
// // // //               </button>
// // // //             ))}
// // // //           </div>
// // // //         )}
// // // //       </div>

// // // //       <div className="flex items-center justify-between py-5 text-xs text-[#89766A]">
// // // //         <p>
// // // //           Showing{" "}
// // // //           <span className="font-semibold text-[#4B165C]">
// // // //             {displayed.length}
// // // //           </span>{" "}
// // // //           of{" "}
// // // //           <span className="font-semibold text-[#4B165C]">
// // // //             {results.length}
// // // //           </span>{" "}
// // // //           lovely {results.length === 1 ? "find" : "finds"}
// // // //         </p>

// // // //         {hasFilters && (
// // // //           <button
// // // //             type="button"
// // // //             onClick={reset}
// // // //             className="flex items-center gap-1.5 text-[#4B165C] underline underline-offset-4"
// // // //           >
// // // //             <X size={13} />
// // // //             Clear filters
// // // //           </button>
// // // //         )}
// // // //       </div>

// // // //       {results.length === 0 ? (
// // // //         <div className="py-20 text-center">
// // // //           <p className="font-serif text-3xl italic text-[#4B165C]">
// // // //             Nothing quite like that, yet.
// // // //           </p>

// // // //           <p className="mt-3 text-sm text-[#89766A]">
// // // //             Try another word or clear your filters.
// // // //           </p>

// // // //           <button
// // // //             type="button"
// // // //             onClick={reset}
// // // //             className="mt-7 border border-[#4B165C] px-7 py-4 text-[10px] font-semibold tracking-[0.15em] text-[#4B165C] hover:bg-[#4B165C] hover:text-[#F7F2EA]"
// // // //           >
// // // //             CLEAR FILTERS
// // // //           </button>
// // // //         </div>
// // // //       ) : (
// // // //         <>
// // // //           <div className="grid grid-cols-2 gap-x-3 gap-y-10 sm:gap-x-5 sm:gap-y-14 lg:grid-cols-4">
// // // //             {displayed.map((p, i) => (
// // // //               <Reveal key={p.id} delay={(i % 4) * 90}>
// // // //                 <ProductCard
// // // //                   product={p}
// // // //                   variant="overlay"
// // // //                   onAddToBag={onAddToBag}
// // // //                   isSaved={saved.includes(p.id)}
// // // //                   onToggleSaved={onToggleSaved}
// // // //                   go={go}
// // // //                 />
// // // //               </Reveal>
// // // //             ))}
// // // //           </div>

// // // //           {hiddenCount > 0 && (
// // // //             <div className="mt-14 flex justify-center">
// // // //               <button
// // // //                 type="button"
// // // //                 onClick={() => setShowAll(true)}
// // // //                 className="group inline-flex items-center gap-4 border border-[#4B165C] px-9 py-4 text-[10px] font-semibold tracking-[0.16em] text-[#4B165C] transition-all duration-300 hover:bg-[#4B165C] hover:text-[#F7F2EA]"
// // // //               >
// // // //                 SEE MORE ({hiddenCount})
// // // //                 <ArrowUpRight
// // // //                   size={15}
// // // //                   className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
// // // //                 />
// // // //               </button>
// // // //             </div>
// // // //           )}
// // // //         </>
// // // //       )}
// // // //     </div>
// // // //   );
// // // // }

// // // // export default function ProductLinePage(props: CommerceProps) {
// // // //   return (
// // // //     <section className="relative overflow-hidden bg-[#EFE6DC] px-5 pb-24 pt-36 sm:px-10 sm:pt-44 lg:pb-32">
// // // //       {/*
// // // //         Keeps the purple header solid at all times on this page (like the serum page),
// // // //         instead of turning transparent until the visitor scrolls.
// // // //         It only applies while this page is on screen.
// // // //       */}
// // // //       <style>{`
// // // //         body > header.fixed {
// // // //           background-color: rgba(48, 35, 47, 0.97) !important;
// // // //           border-bottom-color: rgba(217, 190, 139, 0.4) !important;
// // // //           -webkit-backdrop-filter: blur(24px) !important;
// // // //           backdrop-filter: blur(24px) !important;
// // // //         }
// // // //       `}</style>

// // // //       <div className="pointer-events-none absolute -right-40 top-24 h-96 w-96 rounded-full border border-[#B99A62]/20" />

// // // //       <div className="relative mx-auto max-w-[1500px]">

// // // //         {/* Back to Home */}
// // // //         <button
// // // //           type="button"
// // // //           onClick={() => props.go("/")}
// // // //           className="group mb-10 inline-flex items-center gap-3 text-[10px] font-semibold tracking-[0.16em] text-[#4B165C] transition-colors duration-300 hover:text-[#9A8061]"
// // // //         >
// // // //           <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[#B99A62]/50 transition-all duration-300 group-hover:border-[#4B165C] group-hover:bg-[#4B165C] group-hover:text-[#F7F2EA]">
// // // //             <ArrowLeft size={15} />
// // // //           </span>

// // // //           BACK TO HOME
// // // //         </button>

// // // //         <Eyebrow>THE FULL EDIT</Eyebrow>

// // // //         <h1 className="mt-6 font-serif text-5xl leading-[1.05] tracking-[-0.045em] text-[#4B165C] sm:text-6xl lg:text-7xl">
// // // //           The Soft Edit
// // // //           <br />
// // // //           <em className="text-[#9A8061]">Product Line.</em>
// // // //         </h1>

// // // //         <p className="mt-6 max-w-xl text-sm leading-8 text-[#7A685E] sm:text-base">
// // // //           Every piece in the store, in one place. Hover for the details, tap
// // // //           the heart to save your favourites.
// // // //         </p>

// // // //         <div className="mt-12">
// // // //           <FilterableGrid {...props} />
// // // //         </div>

// // // //         <div className="mt-20 flex flex-wrap items-center justify-center gap-4 text-center">
// // // //           <span className="h-px w-10 bg-[#B99A62]/70" />

// // // //           <p className="font-serif text-lg italic text-[#7D8768]">
// // // //             Live beautifully.
// // // //           </p>

// // // //           <span className="h-px w-10 bg-[#B99A62]/70" />
// // // //         </div>

// // // //         <div className="mt-6 text-center">
// // // //           <button
// // // //             type="button"
// // // //             onClick={() =>
// // // //               props.go("/collection/" + slugify("Pots"))
// // // //             }
// // // //             className="inline-flex items-center gap-3 text-[10px] font-semibold tracking-[0.16em] text-[#4B165C]"
// // // //           >
// // // //             BROWSE BY COLLECTION
// // // //             <ArrowUpRight size={15} />
// // // //           </button>
// // // //         </div>
// // // //       </div>
// // // //     </section>
// // // //   );
// // // // }

// // // import { useEffect, useMemo, useState } from "react";
// // // import {
// // //   ArrowLeft,
// // //   ArrowUpRight,
// // //   Search,
// // //   SlidersHorizontal,
// // //   X,
// // // } from "lucide-react";

// // // import {
// // //   COLLECTIONS,
// // //   STORE_PRODUCTS,
// // //   slugify,
// // //   type StoreProduct,
// // // } from "../data/catalog";

// // // import {
// // //   Eyebrow,
// // //   ProductCard,
// // //   Reveal,
// // //   type CommerceProps,
// // // } from "../components/ui";

// // // /* -------------------------------------------------------------------------- */
// // // /*  AVAILABILITY                                                              */
// // // /* -------------------------------------------------------------------------- */

// // // /**
// // //  * A product is "available" when it has a name, a photo and is in stock.
// // //  * Anything else (blank rows, missing photos, sold-out items) is hidden from the
// // //  * product line, so customers only ever see items they can actually order.
// // //  * To sell something out, set its stock to 0 in data/catalog.ts.
// // //  */
// // // export function isAvailable(p: StoreProduct) {
// // //   return Boolean(p.name && p.name.trim()) && Boolean(p.image) && p.stock > 0;
// // // }

// // // const AVAILABLE_PRODUCTS = STORE_PRODUCTS.filter(isAvailable);

// // // /* -------------------------------------------------------------------------- */
// // // /*  CLASSES                                                                   */
// // // /*  The catalogue categories are too broad (most items sit under              */
// // // /*  "Self-care Basics"), so the product line groups items into these          */
// // // /*  classes by product name instead.                                          */
// // // /* -------------------------------------------------------------------------- */

// // // type ShopClass = { key: string; name: string; blurb: string };

// // // /** Display order of the classes on the page. */
// // // const SHOP_CLASSES: ShopClass[] = [
// // //   {
// // //     key: "skin",
// // //     name: "Skincare",
// // //     blurb: "Masks, toners, cleansers, serums and creams for a softer glow.",
// // //   },
// // //   {
// // //     key: "body",
// // //     name: "Bath & Body",
// // //     blurb: "Washes, scrubs, foot care and everyday bath rituals.",
// // //   },
// // //   {
// // //     key: "hair",
// // //     name: "Hair Care & Accessories",
// // //     blurb: "Bonnets, combs, oils and the little things that keep hair happy.",
// // //   },
// // //   {
// // //     key: "makeup",
// // //     name: "Makeup & Lashes",
// // //     blurb: "Glosses, lashes, liners and finishing touches.",
// // //   },
// // //   {
// // //     key: "candles",
// // //     name: "Candles",
// // //     blurb: "Light the mood, slow the evening.",
// // //   },
// // //   {
// // //     key: "fragrance",
// // //     name: "Home Fragrance & Diffusers",
// // //     blurb: "Room sprays, diffusers, oils and incense for a home that smells like you.",
// // //   },
// // //   {
// // //     key: "home",
// // //     name: "Home, Decor & Accessories",
// // //     blurb: "Little details, lived in beautifully.",
// // //   },
// // //   {
// // //     key: "tea",
// // //     name: "Tea, Coffee & Treats",
// // //     blurb: "A warm cup for the slow moments.",
// // //   },
// // //   {
// // //     key: "books",
// // //     name: "Books & Journals",
// // //     blurb: "A little inspiration for a softer everyday.",
// // //   },
// // // ];

// // // /** First matching rule wins, so the order matters. Anything unmatched goes to "home". */
// // // const CLASS_RULES: [string, RegExp][] = [
// // //   ["candles", /candle|flickering flame|aroma di rogito|bougie|calabash/i],
// // //   ["tea", /\b(tea|coffee|frappe|sweetener|mokate|twinings|loyd)\b/i],
// // //   ["books", /\b(journal|book|sketch)\b/i],
// // //   [
// // //     "makeup",
// // //     /lip ?gloss|glassy gloss|\bgloss\b|eyeliner|eyelash|lashes|press-on|nails|setting spray|makeup spray|blossomakeup/i,
// // //   ],
// // //   ["body", /hair & body fragrance/i],
// // //   ["skin", /facial towel|makeup remover/i],
// // //   [
// // //     "fragrance",
// // //     /fragranc|diffuser|room spray|air freshener|incense|fragrant disc|essential oil|lime oil|perfume oil|aroma/i,
// // //   ],
// // //   [
// // //     "hair",
// // //     /\bhair\b|bonnet|comb\b|brush|keratin|argan|olive oil|headband/i,
// // //   ],
// // //   ["body", /dr\.? ?teal|urea repair|oil gel/i],
// // //   [
// // //     "body",
// // //     /body|foot|socks|toes|hand balm|deodorant|bath|soap|razor|towel|cottonelle|scrub|crystals/i,
// // //   ],
// // //   [
// // //     "skin",
// // //     /mask|toner|serum|cleanser|cleansing balm|cream|creame|moisturi[sz]er|sunscreen|sun protection|\bsun\b|pore pad|\bpad\b|pimple|facial|lip treatment|ceramide|jelly|collagen|niacinamide|azelaic|kojic|vitamin c|eucerin|la ?roche|auva|\banua\b|joseon|\bboj\b|medicube|\btila\b/i,
// // //   ],
// // // ];

// // // function classKeyOf(p: StoreProduct): string {
// // //   const name = p.name.trim();
// // //   for (const [key, re] of CLASS_RULES) {
// // //     if (re.test(name)) return key;
// // //   }
// // //   return "home";
// // // }

// // // const CLASS_BY_ID = new Map<number, string>(
// // //   AVAILABLE_PRODUCTS.map((p) => [p.id, classKeyOf(p)]),
// // // );

// // // const CLASS_NAME: Record<string, string> = Object.fromEntries(
// // //   SHOP_CLASSES.map((c) => [c.key, c.name]),
// // // );

// // // /* -------------------------------------------------------------------------- */
// // // /*  SHARED BITS                                                               */
// // // /* -------------------------------------------------------------------------- */

// // // type Sort = "featured" | "low" | "high" | "az";

// // // // 6 rows x 4 per row (used by the single-category grid)
// // // const INITIAL_VISIBLE = 24;

// // // // Items shown per class before "See all" (2 rows of 4 on desktop)
// // // const PER_CLASS_VISIBLE = 8;

// // // const PRICE_BANDS: [string, number, number][] = [
// // //   ["Any price", 0, Infinity],
// // //   ["Under ₦10,000", 0, 10000],
// // //   ["₦10,000 – ₦20,000", 10000, 20000],
// // //   ["₦20,000 – ₦40,000", 20000, 40000],
// // //   ["Over ₦40,000", 40000, Infinity],
// // // ];

// // // const SELECT_CLASS =
// // //   "min-h-12 border border-[#D8C8B7] bg-[#F7F2EA] px-4 text-xs text-[#5A4037] outline-none transition-colors focus:border-[#4B165C]";

// // // const GRID_CLASS =
// // //   "grid grid-cols-2 gap-x-3 gap-y-10 sm:gap-x-5 sm:gap-y-14 lg:grid-cols-4";

// // // function sortList(list: StoreProduct[], sort: Sort) {
// // //   if (sort === "low") return [...list].sort((a, b) => a.price - b.price);
// // //   if (sort === "high") return [...list].sort((a, b) => b.price - a.price);
// // //   if (sort === "az") return [...list].sort((a, b) => a.name.localeCompare(b.name));
// // //   return list;
// // // }

// // // /* -------------------------------------------------------------------------- */
// // // /*  FilterableGrid — flat grid, used by every collection page                 */
// // // /* -------------------------------------------------------------------------- */

// // // /** Searchable, filterable, sortable grid. Used by every collection page. */
// // // export function FilterableGrid({
// // //   fixedCategory,
// // //   onAddToBag,
// // //   saved,
// // //   onToggleSaved,
// // //   go,
// // // }: CommerceProps & { fixedCategory?: string }) {
// // //   const [q, setQ] = useState("");
// // //   const [cat, setCat] = useState(fixedCategory ?? "All");
// // //   const [sort, setSort] = useState<Sort>("featured");
// // //   const [band, setBand] = useState(0);
// // //   const [onlyNew, setOnlyNew] = useState(false);
// // //   const [showAll, setShowAll] = useState(false);

// // //   const results = useMemo(() => {
// // //     const term = q.trim().toLowerCase();
// // //     const [, lo, hi] = PRICE_BANDS[band];

// // //     const list = AVAILABLE_PRODUCTS.filter((p) => {
// // //       if (fixedCategory && p.category !== fixedCategory) return false;
// // //       if (!fixedCategory && cat !== "All" && p.category !== cat) return false;

// // //       if (
// // //         term &&
// // //         !`${p.name} ${p.category} ${p.tag ?? ""}`.toLowerCase().includes(term)
// // //       ) {
// // //         return false;
// // //       }

// // //       if (p.price < lo || p.price >= hi) return false;
// // //       if (onlyNew && p.tag !== "NEW") return false;

// // //       return true;
// // //     });

// // //     return sortList(list, sort);
// // //   }, [q, cat, sort, band, onlyNew, fixedCategory]);

// // //   // Go back to the first 24 whenever the filters change.
// // //   useEffect(() => {
// // //     setShowAll(false);
// // //   }, [q, cat, sort, band, onlyNew, fixedCategory]);

// // //   const displayed = showAll ? results : results.slice(0, INITIAL_VISIBLE);
// // //   const hiddenCount = results.length - displayed.length;

// // //   const hasFilters =
// // //     q ||
// // //     (!fixedCategory && cat !== "All") ||
// // //     band !== 0 ||
// // //     onlyNew ||
// // //     sort !== "featured";

// // //   function reset() {
// // //     setQ("");
// // //     setCat(fixedCategory ?? "All");
// // //     setSort("featured");
// // //     setBand(0);
// // //     setOnlyNew(false);
// // //     setShowAll(false);
// // //   }

// // //   return (
// // //     <div>
// // //       <div className="border-y border-[#E6D9CA] py-6">
// // //         <div className="flex flex-col gap-4 lg:flex-row lg:items-center">
// // //           <label className="relative flex-1">
// // //             <span className="sr-only">Search products</span>

// // //             <Search
// // //               size={18}
// // //               className="absolute left-4 top-1/2 -translate-y-1/2 text-[#9A8061]"
// // //             />

// // //             <input
// // //               type="search"
// // //               value={q}
// // //               onChange={(e) => setQ(e.target.value)}
// // //               placeholder="Search skincare, candles, hair, fragrance…"
// // //               className="min-h-12 w-full border border-[#D8C8B7] bg-[#F7F2EA] pl-11 pr-4 text-sm text-[#5A4037] outline-none transition-all placeholder:text-[#98877D] focus:border-[#4B165C] focus:ring-2 focus:ring-[#4B165C]/10"
// // //             />
// // //           </label>

// // //           <div className="flex flex-wrap items-center gap-3">
// // //             <SlidersHorizontal
// // //               size={17}
// // //               className="hidden text-[#9A8061] sm:block"
// // //             />

// // //             <select
// // //               aria-label="Price"
// // //               value={band}
// // //               onChange={(e) => setBand(Number(e.target.value))}
// // //               className={SELECT_CLASS}
// // //             >
// // //               {PRICE_BANDS.map(([label], i) => (
// // //                 <option key={label} value={i}>
// // //                   {label}
// // //                 </option>
// // //               ))}
// // //             </select>

// // //             <select
// // //               aria-label="Sort"
// // //               value={sort}
// // //               onChange={(e) => setSort(e.target.value as Sort)}
// // //               className={SELECT_CLASS}
// // //             >
// // //               <option value="featured">Featured</option>
// // //               <option value="low">Price: low to high</option>
// // //               <option value="high">Price: high to low</option>
// // //               <option value="az">Name: A to Z</option>
// // //             </select>

// // //             <button
// // //               type="button"
// // //               aria-pressed={onlyNew}
// // //               onClick={() => setOnlyNew((v) => !v)}
// // //               className={`min-h-12 border px-5 text-[10px] font-semibold tracking-[0.14em] transition-all duration-300 ${
// // //                 onlyNew
// // //                   ? "border-[#4B165C] bg-[#4B165C] text-[#F7F2EA]"
// // //                   : "border-[#D8C8B7] text-[#6D594D] hover:border-[#4B165C] hover:text-[#4B165C]"
// // //               }`}
// // //             >
// // //               NEW IN
// // //             </button>
// // //           </div>
// // //         </div>

// // //         {!fixedCategory && (
// // //           <div className="mt-5 flex flex-wrap gap-2">
// // //             {["All", ...COLLECTIONS.map((c) => c.name)].map((name) => (
// // //               <button
// // //                 key={name}
// // //                 type="button"
// // //                 onClick={() => setCat(name)}
// // //                 aria-pressed={cat === name}
// // //                 className={`rounded-full border px-4 py-2.5 text-[10px] transition-all duration-300 sm:text-xs ${
// // //                   cat === name
// // //                     ? "border-[#4B165C] bg-[#4B165C] text-[#F7F2EA] shadow-md"
// // //                     : "border-[#CDBBAA] bg-[#F7F2EA]/60 text-[#6D594D] hover:border-[#4B165C] hover:text-[#4B165C]"
// // //                 }`}
// // //               >
// // //                 {name}
// // //               </button>
// // //             ))}
// // //           </div>
// // //         )}
// // //       </div>

// // //       <div className="flex items-center justify-between py-5 text-xs text-[#89766A]">
// // //         <p>
// // //           Showing{" "}
// // //           <span className="font-semibold text-[#4B165C]">
// // //             {displayed.length}
// // //           </span>{" "}
// // //           of{" "}
// // //           <span className="font-semibold text-[#4B165C]">
// // //             {results.length}
// // //           </span>{" "}
// // //           lovely {results.length === 1 ? "find" : "finds"}
// // //         </p>

// // //         {hasFilters && (
// // //           <button
// // //             type="button"
// // //             onClick={reset}
// // //             className="flex items-center gap-1.5 text-[#4B165C] underline underline-offset-4"
// // //           >
// // //             <X size={13} />
// // //             Clear filters
// // //           </button>
// // //         )}
// // //       </div>

// // //       {results.length === 0 ? (
// // //         <div className="py-20 text-center">
// // //           <p className="font-serif text-3xl italic text-[#4B165C]">
// // //             Nothing quite like that, yet.
// // //           </p>

// // //           <p className="mt-3 text-sm text-[#89766A]">
// // //             Try another word or clear your filters.
// // //           </p>

// // //           <button
// // //             type="button"
// // //             onClick={reset}
// // //             className="mt-7 border border-[#4B165C] px-7 py-4 text-[10px] font-semibold tracking-[0.15em] text-[#4B165C] hover:bg-[#4B165C] hover:text-[#F7F2EA]"
// // //           >
// // //             CLEAR FILTERS
// // //           </button>
// // //         </div>
// // //       ) : (
// // //         <>
// // //           <div className={GRID_CLASS}>
// // //             {displayed.map((p, i) => (
// // //               <Reveal key={p.id} delay={(i % 4) * 90}>
// // //                 <ProductCard
// // //                   product={p}
// // //                   variant="overlay"
// // //                   onAddToBag={onAddToBag}
// // //                   isSaved={saved.includes(p.id)}
// // //                   onToggleSaved={onToggleSaved}
// // //                   go={go}
// // //                 />
// // //               </Reveal>
// // //             ))}
// // //           </div>

// // //           {hiddenCount > 0 && (
// // //             <div className="mt-14 flex justify-center">
// // //               <button
// // //                 type="button"
// // //                 onClick={() => setShowAll(true)}
// // //                 className="group inline-flex items-center gap-4 border border-[#4B165C] px-9 py-4 text-[10px] font-semibold tracking-[0.16em] text-[#4B165C] transition-all duration-300 hover:bg-[#4B165C] hover:text-[#F7F2EA]"
// // //               >
// // //                 SEE MORE ({hiddenCount})
// // //                 <ArrowUpRight
// // //                   size={15}
// // //                   className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
// // //                 />
// // //               </button>
// // //             </div>
// // //           )}
// // //         </>
// // //       )}
// // //     </div>
// // //   );
// // // }

// // // /* -------------------------------------------------------------------------- */
// // // /*  ClassifiedProductLine — the full product line, arranged in classes        */
// // // /* -------------------------------------------------------------------------- */

// // // function ClassifiedProductLine({
// // //   onAddToBag,
// // //   saved,
// // //   onToggleSaved,
// // //   go,
// // // }: CommerceProps) {
// // //   const [q, setQ] = useState("");
// // //   const [activeClass, setActiveClass] = useState("All");
// // //   const [sort, setSort] = useState<Sort>("featured");
// // //   const [band, setBand] = useState(0);
// // //   const [onlyNew, setOnlyNew] = useState(false);
// // //   const [expanded, setExpanded] = useState<string[]>([]);

// // //   // Available items that match the search, price and "new in" filters.
// // //   const filtered = useMemo(() => {
// // //     const term = q.trim().toLowerCase();
// // //     const [, lo, hi] = PRICE_BANDS[band];

// // //     return AVAILABLE_PRODUCTS.filter((p) => {
// // //       if (
// // //         term &&
// // //         !`${p.name} ${p.category} ${p.tag ?? ""} ${
// // //           CLASS_NAME[CLASS_BY_ID.get(p.id) ?? "home"]
// // //         }`
// // //           .toLowerCase()
// // //           .includes(term)
// // //       ) {
// // //         return false;
// // //       }

// // //       if (p.price < lo || p.price >= hi) return false;
// // //       if (onlyNew && p.tag !== "NEW") return false;

// // //       return true;
// // //     });
// // //   }, [q, band, onlyNew]);

// // //   // One section per class, each sorted on its own.
// // //   const sections = useMemo(
// // //     () =>
// // //       SHOP_CLASSES.map((c) => ({
// // //         ...c,
// // //         items: sortList(
// // //           filtered.filter((p) => CLASS_BY_ID.get(p.id) === c.key),
// // //           sort,
// // //         ),
// // //       })).filter((s) => s.items.length > 0),
// // //     [filtered, sort],
// // //   );

// // //   const total = sections.reduce((sum, s) => sum + s.items.length, 0);

// // //   // If the chosen class has no results any more, fall back to showing everything.
// // //   const classIsEmpty =
// // //     activeClass !== "All" && !sections.some((s) => s.key === activeClass);

// // //   useEffect(() => {
// // //     if (classIsEmpty) setActiveClass("All");
// // //   }, [classIsEmpty]);

// // //   const visibleSections =
// // //     activeClass === "All"
// // //       ? sections
// // //       : sections.filter((s) => s.key === activeClass);

// // //   const hasFilters =
// // //     q !== "" ||
// // //     activeClass !== "All" ||
// // //     band !== 0 ||
// // //     onlyNew ||
// // //     sort !== "featured";

// // //   function reset() {
// // //     setQ("");
// // //     setActiveClass("All");
// // //     setSort("featured");
// // //     setBand(0);
// // //     setOnlyNew(false);
// // //     setExpanded([]);
// // //   }

// // //   function toggleExpanded(key: string) {
// // //     setExpanded((current) =>
// // //       current.includes(key)
// // //         ? current.filter((k) => k !== key)
// // //         : [...current, key],
// // //     );
// // //   }

// // //   const chipClass = (active: boolean) =>
// // //     `shrink-0 rounded-full border px-4 py-2.5 text-[10px] transition-all duration-300 sm:text-xs ${
// // //       active
// // //         ? "border-[#4B165C] bg-[#4B165C] text-[#F7F2EA] shadow-md"
// // //         : "border-[#CDBBAA] bg-[#F7F2EA]/80 text-[#6D594D] hover:border-[#4B165C] hover:text-[#4B165C]"
// // //     }`;

// // //   return (
// // //     <div>
// // //       {/* SEARCH + FILTERS */}
// // //       <div className="border-t border-[#E6D9CA] py-6">
// // //         <div className="flex flex-col gap-4 lg:flex-row lg:items-center">
// // //           <label className="relative flex-1">
// // //             <span className="sr-only">Search products</span>

// // //             <Search
// // //               size={18}
// // //               className="absolute left-4 top-1/2 -translate-y-1/2 text-[#9A8061]"
// // //             />

// // //             <input
// // //               type="search"
// // //               value={q}
// // //               onChange={(e) => setQ(e.target.value)}
// // //               placeholder="Search skincare, candles, hair, fragrance…"
// // //               className="min-h-12 w-full border border-[#D8C8B7] bg-[#F7F2EA] pl-11 pr-4 text-sm text-[#5A4037] outline-none transition-all placeholder:text-[#98877D] focus:border-[#4B165C] focus:ring-2 focus:ring-[#4B165C]/10"
// // //             />
// // //           </label>

// // //           <div className="flex flex-wrap items-center gap-3">
// // //             <SlidersHorizontal
// // //               size={17}
// // //               className="hidden text-[#9A8061] sm:block"
// // //             />

// // //             <select
// // //               aria-label="Price"
// // //               value={band}
// // //               onChange={(e) => setBand(Number(e.target.value))}
// // //               className={SELECT_CLASS}
// // //             >
// // //               {PRICE_BANDS.map(([label], i) => (
// // //                 <option key={label} value={i}>
// // //                   {label}
// // //                 </option>
// // //               ))}
// // //             </select>

// // //             <select
// // //               aria-label="Sort"
// // //               value={sort}
// // //               onChange={(e) => setSort(e.target.value as Sort)}
// // //               className={SELECT_CLASS}
// // //             >
// // //               <option value="featured">Featured</option>
// // //               <option value="low">Price: low to high</option>
// // //               <option value="high">Price: high to low</option>
// // //               <option value="az">Name: A to Z</option>
// // //             </select>

// // //             <button
// // //               type="button"
// // //               aria-pressed={onlyNew}
// // //               onClick={() => setOnlyNew((v) => !v)}
// // //               className={`min-h-12 border px-5 text-[10px] font-semibold tracking-[0.14em] transition-all duration-300 ${
// // //                 onlyNew
// // //                   ? "border-[#4B165C] bg-[#4B165C] text-[#F7F2EA]"
// // //                   : "border-[#D8C8B7] text-[#6D594D] hover:border-[#4B165C] hover:text-[#4B165C]"
// // //               }`}
// // //             >
// // //               NEW IN
// // //             </button>
// // //           </div>
// // //         </div>
// // //       </div>

// // //       {/* CLASS CHIPS (stay under the header while scrolling) */}
// // //       <div className="sticky top-[76px] z-30 -mx-5 border-y border-[#E6D9CA] bg-[#EFE6DC]/95 px-5 py-3 backdrop-blur-md sm:top-[94px] sm:-mx-10 sm:px-10 lg:top-[108px]">
// // //         <div
// // //           className="flex gap-2 overflow-x-auto pb-1"
// // //           style={{ scrollbarWidth: "none" }}
// // //         >
// // //           <button
// // //             type="button"
// // //             onClick={() => setActiveClass("All")}
// // //             aria-pressed={activeClass === "All"}
// // //             className={chipClass(activeClass === "All")}
// // //           >
// // //             All ({total})
// // //           </button>

// // //           {sections.map((s) => (
// // //             <button
// // //               key={s.key}
// // //               type="button"
// // //               onClick={() => setActiveClass(s.key)}
// // //               aria-pressed={activeClass === s.key}
// // //               className={chipClass(activeClass === s.key)}
// // //             >
// // //               {s.name} ({s.items.length})
// // //             </button>
// // //           ))}
// // //         </div>
// // //       </div>

// // //       <div className="flex items-center justify-between py-5 text-xs text-[#89766A]">
// // //         <p>
// // //           <span className="font-semibold text-[#4B165C]">{total}</span> lovely{" "}
// // //           {total === 1 ? "find" : "finds"} in{" "}
// // //           <span className="font-semibold text-[#4B165C]">
// // //             {visibleSections.length}
// // //           </span>{" "}
// // //           {visibleSections.length === 1 ? "collection" : "collections"}
// // //         </p>

// // //         {hasFilters && (
// // //           <button
// // //             type="button"
// // //             onClick={reset}
// // //             className="flex items-center gap-1.5 text-[#4B165C] underline underline-offset-4"
// // //           >
// // //             <X size={13} />
// // //             Clear filters
// // //           </button>
// // //         )}
// // //       </div>

// // //       {/* SECTIONS */}
// // //       {total === 0 ? (
// // //         <div className="py-20 text-center">
// // //           <p className="font-serif text-3xl italic text-[#4B165C]">
// // //             Nothing quite like that, yet.
// // //           </p>

// // //           <p className="mt-3 text-sm text-[#89766A]">
// // //             Try another word or clear your filters.
// // //           </p>

// // //           <button
// // //             type="button"
// // //             onClick={reset}
// // //             className="mt-7 border border-[#4B165C] px-7 py-4 text-[10px] font-semibold tracking-[0.15em] text-[#4B165C] hover:bg-[#4B165C] hover:text-[#F7F2EA]"
// // //           >
// // //             CLEAR FILTERS
// // //           </button>
// // //         </div>
// // //       ) : (
// // //         <div className="space-y-20 sm:space-y-28">
// // //           {visibleSections.map((section, sectionIndex) => {
// // //             // A single chosen class always shows everything in it.
// // //             const showEverything =
// // //               activeClass !== "All" || expanded.includes(section.key);

// // //             const shown = showEverything
// // //               ? section.items
// // //               : section.items.slice(0, PER_CLASS_VISIBLE);

// // //             const hidden = section.items.length - shown.length;

// // //             return (
// // //               <section
// // //                 key={section.key}
// // //                 id={`class-${section.key}`}
// // //                 aria-labelledby={`class-title-${section.key}`}
// // //                 className="scroll-mt-52"
// // //               >
// // //                 <Reveal direction="none">
// // //                   <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
// // //                     <div className="max-w-2xl">
// // //                       <p className="text-[9px] font-medium tracking-[0.24em] text-[#7D8768] sm:text-[10px]">
// // //                         {String(sectionIndex + 1).padStart(2, "0")} —{" "}
// // //                         {section.items.length}{" "}
// // //                         {section.items.length === 1 ? "PIECE" : "PIECES"}
// // //                       </p>

// // //                       <h2
// // //                         id={`class-title-${section.key}`}
// // //                         className="mt-3 font-serif text-3xl leading-[1.1] tracking-[-0.04em] text-[#4B165C] sm:text-4xl"
// // //                       >
// // //                         {section.name}
// // //                       </h2>

// // //                       <p className="mt-3 text-sm leading-7 text-[#7A685E]">
// // //                         {section.blurb}
// // //                       </p>
// // //                     </div>

// // //                     {activeClass === "All" &&
// // //                       section.items.length > PER_CLASS_VISIBLE && (
// // //                         <button
// // //                           type="button"
// // //                           onClick={() => toggleExpanded(section.key)}
// // //                           className="group inline-flex items-center gap-3 self-start border-b border-[#B99A62] pb-2 text-[10px] font-semibold tracking-[0.17em] text-[#4B165C] transition-colors hover:text-[#7D8768] sm:self-auto"
// // //                         >
// // //                           {showEverything
// // //                             ? "SHOW LESS"
// // //                             : `SEE ALL ${section.items.length}`}
// // //                           <ArrowUpRight
// // //                             size={15}
// // //                             className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
// // //                           />
// // //                         </button>
// // //                       )}
// // //                   </div>
// // //                 </Reveal>

// // //                 <div className="mb-8 mt-6 h-px w-full bg-gradient-to-r from-[#B99A62]/70 via-[#D8C8B7] to-transparent sm:mb-10" />

// // //                 <div className={GRID_CLASS}>
// // //                   {shown.map((p, i) => (
// // //                     <Reveal key={p.id} delay={(i % 4) * 90}>
// // //                       <ProductCard
// // //                         product={p}
// // //                         variant="overlay"
// // //                         onAddToBag={onAddToBag}
// // //                         isSaved={saved.includes(p.id)}
// // //                         onToggleSaved={onToggleSaved}
// // //                         go={go}
// // //                       />
// // //                     </Reveal>
// // //                   ))}
// // //                 </div>

// // //                 {hidden > 0 && (
// // //                   <div className="mt-12 flex justify-center">
// // //                     <button
// // //                       type="button"
// // //                       onClick={() => toggleExpanded(section.key)}
// // //                       className="group inline-flex items-center gap-4 border border-[#4B165C] px-9 py-4 text-[10px] font-semibold tracking-[0.16em] text-[#4B165C] transition-all duration-300 hover:bg-[#4B165C] hover:text-[#F7F2EA]"
// // //                     >
// // //                       SEE ALL {section.name.toUpperCase()} ({hidden} MORE)
// // //                       <ArrowUpRight
// // //                         size={15}
// // //                         className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
// // //                       />
// // //                     </button>
// // //                   </div>
// // //                 )}
// // //               </section>
// // //             );
// // //           })}
// // //         </div>
// // //       )}
// // //     </div>
// // //   );
// // // }

// // // /* -------------------------------------------------------------------------- */
// // // /*  PAGE                                                                      */
// // // /* -------------------------------------------------------------------------- */

// // // export default function ProductLinePage(props: CommerceProps) {
// // //   return (
// // //     <section className="relative overflow-x-clip bg-[#EFE6DC] px-5 pb-24 pt-36 sm:px-10 sm:pt-44 lg:pb-32">
// // //       <div className="pointer-events-none absolute -right-40 top-24 h-96 w-96 rounded-full border border-[#B99A62]/20" />

// // //       <div className="relative mx-auto max-w-[1500px]">
// // //         {/* Back to Home */}
// // //         <button
// // //           type="button"
// // //           onClick={() => props.go("/")}
// // //           className="group mb-10 inline-flex items-center gap-3 text-[10px] font-semibold tracking-[0.16em] text-[#4B165C] transition-colors duration-300 hover:text-[#9A8061]"
// // //         >
// // //           <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[#B99A62]/50 transition-all duration-300 group-hover:border-[#4B165C] group-hover:bg-[#4B165C] group-hover:text-[#F7F2EA]">
// // //             <ArrowLeft size={15} />
// // //           </span>

// // //           BACK TO HOME
// // //         </button>

// // //         <Eyebrow>THE FULL EDIT</Eyebrow>

// // //         <h1 className="mt-6 font-serif text-5xl leading-[1.05] tracking-[-0.045em] text-[#4B165C] sm:text-6xl lg:text-7xl">
// // //           The Soft Edit
// // //           <br />
// // //           <em className="text-[#9A8061]">Product Line.</em>
// // //         </h1>

// // //         <p className="mt-6 max-w-xl text-sm leading-8 text-[#7A685E] sm:text-base">
// // //           Everything that is available right now, arranged by collection.
// // //           Hover for the details, tap the heart to save your favourites.
// // //         </p>

// // //         <div className="mt-12">
// // //           <ClassifiedProductLine {...props} />
// // //         </div>

// // //         <div className="mt-20 flex flex-wrap items-center justify-center gap-4 text-center">
// // //           <span className="h-px w-10 bg-[#B99A62]/70" />

// // //           <p className="font-serif text-lg italic text-[#7D8768]">
// // //             Live beautifully.
// // //           </p>

// // //           <span className="h-px w-10 bg-[#B99A62]/70" />
// // //         </div>

// // //         <div className="mt-6 text-center">
// // //           <button
// // //             type="button"
// // //             onClick={() => props.go("/collection/" + slugify("Pots"))}
// // //             className="inline-flex items-center gap-3 text-[10px] font-semibold tracking-[0.16em] text-[#4B165C]"
// // //           >
// // //             BROWSE BY COLLECTION
// // //             <ArrowUpRight size={15} />
// // //           </button>
// // //         </div>
// // //       </div>
// // //     </section>
// // //   );
// // // }
// // import { useEffect, useMemo, useState } from "react";
// // import {
// //   ArrowLeft,
// //   ArrowUpRight,
// //   Search,
// //   SlidersHorizontal,
// //   X,
// // } from "lucide-react";

// // import {
// //   COLLECTIONS,
// //   STORE_PRODUCTS,
// //   slugify,
// //   type StoreProduct,
// // } from "../data/catalog";

// // import {
// //   Eyebrow,
// //   ProductCard,
// //   Reveal,
// //   type CommerceProps,
// // } from "../components/ui";

// // /* -------------------------------------------------------------------------- */
// // /*  AVAILABILITY                                                              */
// // /* -------------------------------------------------------------------------- */

// // /**
// //  * A product is "available" when it has a name, a photo and is in stock.
// //  * Anything else (blank rows, missing photos, sold-out items) is hidden from the
// //  * product line, so customers only ever see items they can actually order.
// //  * To sell something out, set its stock to 0 in data/catalog.ts.
// //  */
// // export function isAvailable(p: StoreProduct) {
// //   return Boolean(p.name && p.name.trim()) && Boolean(p.image) && p.stock > 0;
// // }

// // const AVAILABLE_PRODUCTS = STORE_PRODUCTS.filter(isAvailable);

// // /* -------------------------------------------------------------------------- */
// // /*  CLASSES                                                                   */
// // /*  The catalogue categories are too broad (most items sit under              */
// // /*  "Self-care Basics"), so the product line groups items into these          */
// // /*  classes by product name instead.                                          */
// // /* -------------------------------------------------------------------------- */

// // type ShopClass = { key: string; name: string; blurb: string };

// // /** Display order of the classes on the page. */
// // const SHOP_CLASSES: ShopClass[] = [
// //   {
// //     key: "skin",
// //     name: "Skincare",
// //     blurb: "Masks, toners, cleansers, serums and creams for a softer glow.",
// //   },
// //   {
// //     key: "body",
// //     name: "Bath & Body",
// //     blurb: "Washes, scrubs, foot care and everyday bath rituals.",
// //   },
// //   {
// //     key: "hair",
// //     name: "Hair Care & Accessories",
// //     blurb: "Bonnets, combs, oils and the little things that keep hair happy.",
// //   },
// //   {
// //     key: "makeup",
// //     name: "Makeup & Lashes",
// //     blurb: "Glosses, lashes, liners and finishing touches.",
// //   },
// //   {
// //     key: "candles",
// //     name: "Candles",
// //     blurb: "Light the mood, slow the evening.",
// //   },
// //   {
// //     key: "fragrance",
// //     name: "Home Fragrance & Diffusers",
// //     blurb: "Room sprays, diffusers, oils and incense for a home that smells like you.",
// //   },
// //   {
// //     key: "home",
// //     name: "Home, Decor & Accessories",
// //     blurb: "Little details, lived in beautifully.",
// //   },
// //   {
// //     key: "tea",
// //     name: "Tea, Coffee & Treats",
// //     blurb: "A warm cup for the slow moments.",
// //   },
// //   {
// //     key: "books",
// //     name: "Books & Journals",
// //     blurb: "A little inspiration for a softer everyday.",
// //   },
// // ];

// // /** First matching rule wins, so the order matters. Anything unmatched goes to "home". */
// // const CLASS_RULES: [string, RegExp][] = [
// //   ["candles", /candle|flickering flame|aroma di rogito|bougie|calabash/i],
// //   ["tea", /\b(tea|coffee|frappe|sweetener|mokate|twinings|loyd)\b/i],
// //   ["books", /\b(journal|book|sketch)\b/i],
// //   [
// //     "makeup",
// //     /lip ?gloss|glassy gloss|\bgloss\b|eyeliner|eyelash|lashes|press-on|nails|setting spray|makeup spray|blossomakeup/i,
// //   ],
// //   ["body", /hair & body fragrance/i],
// //   ["skin", /facial towel|makeup remover/i],
// //   [
// //     "fragrance",
// //     /fragranc|diffuser|room spray|air freshener|incense|fragrant disc|essential oil|lime oil|perfume oil|aroma/i,
// //   ],
// //   [
// //     "hair",
// //     /\bhair\b|bonnet|comb\b|brush|keratin|argan|olive oil|headband/i,
// //   ],
// //   ["body", /dr\.? ?teal|urea repair|oil gel/i],
// //   [
// //     "body",
// //     /body|foot|socks|toes|hand balm|deodorant|bath|soap|razor|towel|cottonelle|scrub|crystals/i,
// //   ],
// //   [
// //     "skin",
// //     /mask|toner|serum|cleanser|cleansing balm|cream|creame|moisturi[sz]er|sunscreen|sun protection|\bsun\b|pore pad|\bpad\b|pimple|facial|lip treatment|ceramide|jelly|collagen|niacinamide|azelaic|kojic|vitamin c|eucerin|la ?roche|auva|\banua\b|joseon|\bboj\b|medicube|\btila\b/i,
// //   ],
// // ];

// // function classKeyOf(p: StoreProduct): string {
// //   const name = p.name.trim();
// //   for (const [key, re] of CLASS_RULES) {
// //     if (re.test(name)) return key;
// //   }
// //   return "home";
// // }

// // /**
// //  * Header category pages (/product-line/<slug>). Each one shows every available
// //  * product from the listed classes. Unknown slugs show the full product line.
// //  */
// // const GROUPS: Record<
// //   string,
// //   { eyebrow: string; title: string; italic: string; blurb: string; classes: string[] }
// // > = {
// //   skincare: {
// //     eyebrow: "SHOP SKINCARE",
// //     title: "Skincare",
// //     italic: "Collection.",
// //     blurb: "Every skincare piece that is available right now: masks, toners, cleansers, serums, creams and sun care.",
// //     classes: ["skin"],
// //   },
// //   "home-decor": {
// //     eyebrow: "SHOP HOME & DECOR",
// //     title: "Home & Decor",
// //     italic: "Collection.",
// //     blurb: "Everything for a softer home: decor, candles, diffusers and the little details in between.",
// //     classes: ["home", "candles", "fragrance"],
// //   },
// //   books: {
// //     eyebrow: "SHOP BOOKS",
// //     title: "Books &",
// //     italic: "Journals.",
// //     blurb: "Books and journals for slow mornings and quiet evenings.",
// //     classes: ["books"],
// //   },
// // };

// // const CLASS_BY_ID = new Map<number, string>(
// //   AVAILABLE_PRODUCTS.map((p) => [p.id, classKeyOf(p)]),
// // );

// // const CLASS_NAME: Record<string, string> = Object.fromEntries(
// //   SHOP_CLASSES.map((c) => [c.key, c.name]),
// // );

// // /* -------------------------------------------------------------------------- */
// // /*  SHARED BITS                                                               */
// // /* -------------------------------------------------------------------------- */

// // type Sort = "featured" | "low" | "high" | "az";

// // // 6 rows x 4 per row (used by the single-category grid)
// // const INITIAL_VISIBLE = 24;

// // // Items shown per class before "See all" (2 rows of 4 on desktop)
// // const PER_CLASS_VISIBLE = 8;

// // const PRICE_BANDS: [string, number, number][] = [
// //   ["Any price", 0, Infinity],
// //   ["Under ₦10,000", 0, 10000],
// //   ["₦10,000 – ₦20,000", 10000, 20000],
// //   ["₦20,000 – ₦40,000", 20000, 40000],
// //   ["Over ₦40,000", 40000, Infinity],
// // ];

// // const SELECT_CLASS =
// //   "min-h-12 border border-[#D8C8B7] bg-[#F7F2EA] px-4 text-xs text-[#5A4037] outline-none transition-colors focus:border-[#4B165C]";

// // const GRID_CLASS =
// //   "grid grid-cols-2 gap-x-3 gap-y-10 sm:gap-x-5 sm:gap-y-14 lg:grid-cols-4";

// // function sortList(list: StoreProduct[], sort: Sort) {
// //   if (sort === "low") return [...list].sort((a, b) => a.price - b.price);
// //   if (sort === "high") return [...list].sort((a, b) => b.price - a.price);
// //   if (sort === "az") return [...list].sort((a, b) => a.name.localeCompare(b.name));
// //   return list;
// // }

// // /* -------------------------------------------------------------------------- */
// // /*  FilterableGrid — flat grid, used by every collection page                 */
// // /* -------------------------------------------------------------------------- */

// // /** Searchable, filterable, sortable grid. Used by every collection page. */
// // export function FilterableGrid({
// //   fixedCategory,
// //   onAddToBag,
// //   saved,
// //   onToggleSaved,
// //   go,
// // }: CommerceProps & { fixedCategory?: string }) {
// //   const [q, setQ] = useState("");
// //   const [cat, setCat] = useState(fixedCategory ?? "All");
// //   const [sort, setSort] = useState<Sort>("featured");
// //   const [band, setBand] = useState(0);
// //   const [onlyNew, setOnlyNew] = useState(false);
// //   const [showAll, setShowAll] = useState(false);

// //   const results = useMemo(() => {
// //     const term = q.trim().toLowerCase();
// //     const [, lo, hi] = PRICE_BANDS[band];

// //     const list = AVAILABLE_PRODUCTS.filter((p) => {
// //       if (fixedCategory && p.category !== fixedCategory) return false;
// //       if (!fixedCategory && cat !== "All" && p.category !== cat) return false;

// //       if (
// //         term &&
// //         !`${p.name} ${p.category} ${p.tag ?? ""}`.toLowerCase().includes(term)
// //       ) {
// //         return false;
// //       }

// //       if (p.price < lo || p.price >= hi) return false;
// //       if (onlyNew && p.tag !== "NEW") return false;

// //       return true;
// //     });

// //     return sortList(list, sort);
// //   }, [q, cat, sort, band, onlyNew, fixedCategory]);

// //   // Go back to the first 24 whenever the filters change.
// //   useEffect(() => {
// //     setShowAll(false);
// //   }, [q, cat, sort, band, onlyNew, fixedCategory]);

// //   const displayed = showAll ? results : results.slice(0, INITIAL_VISIBLE);
// //   const hiddenCount = results.length - displayed.length;

// //   const hasFilters =
// //     q ||
// //     (!fixedCategory && cat !== "All") ||
// //     band !== 0 ||
// //     onlyNew ||
// //     sort !== "featured";

// //   function reset() {
// //     setQ("");
// //     setCat(fixedCategory ?? "All");
// //     setSort("featured");
// //     setBand(0);
// //     setOnlyNew(false);
// //     setShowAll(false);
// //   }

// //   return (
// //     <div>
// //       <div className="border-y border-[#E6D9CA] py-6">
// //         <div className="flex flex-col gap-4 lg:flex-row lg:items-center">
// //           <label className="relative flex-1">
// //             <span className="sr-only">Search products</span>

// //             <Search
// //               size={18}
// //               className="absolute left-4 top-1/2 -translate-y-1/2 text-[#9A8061]"
// //             />

// //             <input
// //               type="search"
// //               value={q}
// //               onChange={(e) => setQ(e.target.value)}
// //               placeholder="Search skincare, candles, hair, fragrance…"
// //               className="min-h-12 w-full border border-[#D8C8B7] bg-[#F7F2EA] pl-11 pr-4 text-sm text-[#5A4037] outline-none transition-all placeholder:text-[#98877D] focus:border-[#4B165C] focus:ring-2 focus:ring-[#4B165C]/10"
// //             />
// //           </label>

// //           <div className="flex flex-wrap items-center gap-3">
// //             <SlidersHorizontal
// //               size={17}
// //               className="hidden text-[#9A8061] sm:block"
// //             />

// //             <select
// //               aria-label="Price"
// //               value={band}
// //               onChange={(e) => setBand(Number(e.target.value))}
// //               className={SELECT_CLASS}
// //             >
// //               {PRICE_BANDS.map(([label], i) => (
// //                 <option key={label} value={i}>
// //                   {label}
// //                 </option>
// //               ))}
// //             </select>

// //             <select
// //               aria-label="Sort"
// //               value={sort}
// //               onChange={(e) => setSort(e.target.value as Sort)}
// //               className={SELECT_CLASS}
// //             >
// //               <option value="featured">Featured</option>
// //               <option value="low">Price: low to high</option>
// //               <option value="high">Price: high to low</option>
// //               <option value="az">Name: A to Z</option>
// //             </select>

// //             <button
// //               type="button"
// //               aria-pressed={onlyNew}
// //               onClick={() => setOnlyNew((v) => !v)}
// //               className={`min-h-12 border px-5 text-[10px] font-semibold tracking-[0.14em] transition-all duration-300 ${
// //                 onlyNew
// //                   ? "border-[#4B165C] bg-[#4B165C] text-[#F7F2EA]"
// //                   : "border-[#D8C8B7] text-[#6D594D] hover:border-[#4B165C] hover:text-[#4B165C]"
// //               }`}
// //             >
// //               NEW IN
// //             </button>
// //           </div>
// //         </div>

// //         {!fixedCategory && (
// //           <div className="mt-5 flex flex-wrap gap-2">
// //             {["All", ...COLLECTIONS.map((c) => c.name)].map((name) => (
// //               <button
// //                 key={name}
// //                 type="button"
// //                 onClick={() => setCat(name)}
// //                 aria-pressed={cat === name}
// //                 className={`rounded-full border px-4 py-2.5 text-[10px] transition-all duration-300 sm:text-xs ${
// //                   cat === name
// //                     ? "border-[#4B165C] bg-[#4B165C] text-[#F7F2EA] shadow-md"
// //                     : "border-[#CDBBAA] bg-[#F7F2EA]/60 text-[#6D594D] hover:border-[#4B165C] hover:text-[#4B165C]"
// //                 }`}
// //               >
// //                 {name}
// //               </button>
// //             ))}
// //           </div>
// //         )}
// //       </div>

// //       <div className="flex items-center justify-between py-5 text-xs text-[#89766A]">
// //         <p>
// //           Showing{" "}
// //           <span className="font-semibold text-[#4B165C]">
// //             {displayed.length}
// //           </span>{" "}
// //           of{" "}
// //           <span className="font-semibold text-[#4B165C]">
// //             {results.length}
// //           </span>{" "}
// //           lovely {results.length === 1 ? "find" : "finds"}
// //         </p>

// //         {hasFilters && (
// //           <button
// //             type="button"
// //             onClick={reset}
// //             className="flex items-center gap-1.5 text-[#4B165C] underline underline-offset-4"
// //           >
// //             <X size={13} />
// //             Clear filters
// //           </button>
// //         )}
// //       </div>

// //       {results.length === 0 ? (
// //         <div className="py-20 text-center">
// //           <p className="font-serif text-3xl italic text-[#4B165C]">
// //             Nothing quite like that, yet.
// //           </p>

// //           <p className="mt-3 text-sm text-[#89766A]">
// //             Try another word or clear your filters.
// //           </p>

// //           <button
// //             type="button"
// //             onClick={reset}
// //             className="mt-7 border border-[#4B165C] px-7 py-4 text-[10px] font-semibold tracking-[0.15em] text-[#4B165C] hover:bg-[#4B165C] hover:text-[#F7F2EA]"
// //           >
// //             CLEAR FILTERS
// //           </button>
// //         </div>
// //       ) : (
// //         <>
// //           <div className={GRID_CLASS}>
// //             {displayed.map((p, i) => (
// //               <Reveal key={p.id} delay={(i % 4) * 90}>
// //                 <ProductCard
// //                   product={p}
// //                   variant="overlay"
// //                   onAddToBag={onAddToBag}
// //                   isSaved={saved.includes(p.id)}
// //                   onToggleSaved={onToggleSaved}
// //                   go={go}
// //                 />
// //               </Reveal>
// //             ))}
// //           </div>

// //           {hiddenCount > 0 && (
// //             <div className="mt-14 flex justify-center">
// //               <button
// //                 type="button"
// //                 onClick={() => setShowAll(true)}
// //                 className="group inline-flex items-center gap-4 border border-[#4B165C] px-9 py-4 text-[10px] font-semibold tracking-[0.16em] text-[#4B165C] transition-all duration-300 hover:bg-[#4B165C] hover:text-[#F7F2EA]"
// //               >
// //                 SEE MORE ({hiddenCount})
// //                 <ArrowUpRight
// //                   size={15}
// //                   className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
// //                 />
// //               </button>
// //             </div>
// //           )}
// //         </>
// //       )}
// //     </div>
// //   );
// // }

// // /* -------------------------------------------------------------------------- */
// // /*  ClassifiedProductLine — the full product line, arranged in classes        */
// // /* -------------------------------------------------------------------------- */

// // function ClassifiedProductLine({
// //   onAddToBag,
// //   saved,
// //   onToggleSaved,
// //   go,
// //   classes,
// // }: CommerceProps & { classes?: string[] }) {
// //   const [q, setQ] = useState("");
// //   const [activeClass, setActiveClass] = useState("All");
// //   const [sort, setSort] = useState<Sort>("featured");
// //   const [band, setBand] = useState(0);
// //   const [onlyNew, setOnlyNew] = useState(false);
// //   const [expanded, setExpanded] = useState<string[]>([]);

// //   // Available items that match the search, price and "new in" filters.
// //   const filtered = useMemo(() => {
// //     const term = q.trim().toLowerCase();
// //     const [, lo, hi] = PRICE_BANDS[band];

// //     return AVAILABLE_PRODUCTS.filter((p) => {
// //       if (classes && !classes.includes(CLASS_BY_ID.get(p.id) ?? "home")) {
// //         return false;
// //       }

// //       if (
// //         term &&
// //         !`${p.name} ${p.category} ${p.tag ?? ""} ${
// //           CLASS_NAME[CLASS_BY_ID.get(p.id) ?? "home"]
// //         }`
// //           .toLowerCase()
// //           .includes(term)
// //       ) {
// //         return false;
// //       }

// //       if (p.price < lo || p.price >= hi) return false;
// //       if (onlyNew && p.tag !== "NEW") return false;

// //       return true;
// //     });
// //   }, [q, band, onlyNew, classes]);

// //   // One section per class, each sorted on its own.
// //   const sections = useMemo(
// //     () =>
// //       SHOP_CLASSES.map((c) => ({
// //         ...c,
// //         items: sortList(
// //           filtered.filter((p) => CLASS_BY_ID.get(p.id) === c.key),
// //           sort,
// //         ),
// //       })).filter((s) => s.items.length > 0),
// //     [filtered, sort],
// //   );

// //   const total = sections.reduce((sum, s) => sum + s.items.length, 0);

// //   // If the chosen class has no results any more, fall back to showing everything.
// //   const classIsEmpty =
// //     activeClass !== "All" && !sections.some((s) => s.key === activeClass);

// //   useEffect(() => {
// //     if (classIsEmpty) setActiveClass("All");
// //   }, [classIsEmpty]);

// //   const visibleSections =
// //     activeClass === "All"
// //       ? sections
// //       : sections.filter((s) => s.key === activeClass);

// //   const hasFilters =
// //     q !== "" ||
// //     activeClass !== "All" ||
// //     band !== 0 ||
// //     onlyNew ||
// //     sort !== "featured";

// //   function reset() {
// //     setQ("");
// //     setActiveClass("All");
// //     setSort("featured");
// //     setBand(0);
// //     setOnlyNew(false);
// //     setExpanded([]);
// //   }

// //   function toggleExpanded(key: string) {
// //     setExpanded((current) =>
// //       current.includes(key)
// //         ? current.filter((k) => k !== key)
// //         : [...current, key],
// //     );
// //   }

// //   const chipClass = (active: boolean) =>
// //     `shrink-0 rounded-full border px-4 py-2.5 text-[10px] transition-all duration-300 sm:text-xs ${
// //       active
// //         ? "border-[#4B165C] bg-[#4B165C] text-[#F7F2EA] shadow-md"
// //         : "border-[#CDBBAA] bg-[#F7F2EA]/80 text-[#6D594D] hover:border-[#4B165C] hover:text-[#4B165C]"
// //     }`;

// //   return (
// //     <div>
// //       {/* SEARCH + FILTERS */}
// //       <div className="border-t border-[#E6D9CA] py-6">
// //         <div className="flex flex-col gap-4 lg:flex-row lg:items-center">
// //           <label className="relative flex-1">
// //             <span className="sr-only">Search products</span>

// //             <Search
// //               size={18}
// //               className="absolute left-4 top-1/2 -translate-y-1/2 text-[#9A8061]"
// //             />

// //             <input
// //               type="search"
// //               value={q}
// //               onChange={(e) => setQ(e.target.value)}
// //               placeholder="Search skincare, candles, hair, fragrance…"
// //               className="min-h-12 w-full border border-[#D8C8B7] bg-[#F7F2EA] pl-11 pr-4 text-sm text-[#5A4037] outline-none transition-all placeholder:text-[#98877D] focus:border-[#4B165C] focus:ring-2 focus:ring-[#4B165C]/10"
// //             />
// //           </label>

// //           <div className="flex flex-wrap items-center gap-3">
// //             <SlidersHorizontal
// //               size={17}
// //               className="hidden text-[#9A8061] sm:block"
// //             />

// //             <select
// //               aria-label="Price"
// //               value={band}
// //               onChange={(e) => setBand(Number(e.target.value))}
// //               className={SELECT_CLASS}
// //             >
// //               {PRICE_BANDS.map(([label], i) => (
// //                 <option key={label} value={i}>
// //                   {label}
// //                 </option>
// //               ))}
// //             </select>

// //             <select
// //               aria-label="Sort"
// //               value={sort}
// //               onChange={(e) => setSort(e.target.value as Sort)}
// //               className={SELECT_CLASS}
// //             >
// //               <option value="featured">Featured</option>
// //               <option value="low">Price: low to high</option>
// //               <option value="high">Price: high to low</option>
// //               <option value="az">Name: A to Z</option>
// //             </select>

// //             <button
// //               type="button"
// //               aria-pressed={onlyNew}
// //               onClick={() => setOnlyNew((v) => !v)}
// //               className={`min-h-12 border px-5 text-[10px] font-semibold tracking-[0.14em] transition-all duration-300 ${
// //                 onlyNew
// //                   ? "border-[#4B165C] bg-[#4B165C] text-[#F7F2EA]"
// //                   : "border-[#D8C8B7] text-[#6D594D] hover:border-[#4B165C] hover:text-[#4B165C]"
// //               }`}
// //             >
// //               NEW IN
// //             </button>
// //           </div>
// //         </div>
// //       </div>

// //       {/* CLASS CHIPS (stay under the header while scrolling) */}
// //       {(!classes || classes.length > 1) && (
// //       <div className="sticky top-[76px] z-30 -mx-5 border-y border-[#E6D9CA] bg-[#EFE6DC]/95 px-5 py-3 backdrop-blur-md sm:top-[94px] sm:-mx-10 sm:px-10 lg:top-[108px]">
// //         <div
// //           className="flex gap-2 overflow-x-auto pb-1"
// //           style={{ scrollbarWidth: "none" }}
// //         >
// //           <button
// //             type="button"
// //             onClick={() => setActiveClass("All")}
// //             aria-pressed={activeClass === "All"}
// //             className={chipClass(activeClass === "All")}
// //           >
// //             All ({total})
// //           </button>

// //           {sections.map((s) => (
// //             <button
// //               key={s.key}
// //               type="button"
// //               onClick={() => setActiveClass(s.key)}
// //               aria-pressed={activeClass === s.key}
// //               className={chipClass(activeClass === s.key)}
// //             >
// //               {s.name} ({s.items.length})
// //             </button>
// //           ))}
// //         </div>
// //       </div>
// //       )}

// //       <div className="flex items-center justify-between py-5 text-xs text-[#89766A]">
// //         <p>
// //           <span className="font-semibold text-[#4B165C]">{total}</span> lovely{" "}
// //           {total === 1 ? "find" : "finds"} in{" "}
// //           <span className="font-semibold text-[#4B165C]">
// //             {visibleSections.length}
// //           </span>{" "}
// //           {visibleSections.length === 1 ? "collection" : "collections"}
// //         </p>

// //         {hasFilters && (
// //           <button
// //             type="button"
// //             onClick={reset}
// //             className="flex items-center gap-1.5 text-[#4B165C] underline underline-offset-4"
// //           >
// //             <X size={13} />
// //             Clear filters
// //           </button>
// //         )}
// //       </div>

// //       {/* SECTIONS */}
// //       {total === 0 ? (
// //         <div className="py-20 text-center">
// //           <p className="font-serif text-3xl italic text-[#4B165C]">
// //             Nothing quite like that, yet.
// //           </p>

// //           <p className="mt-3 text-sm text-[#89766A]">
// //             Try another word or clear your filters.
// //           </p>

// //           <button
// //             type="button"
// //             onClick={reset}
// //             className="mt-7 border border-[#4B165C] px-7 py-4 text-[10px] font-semibold tracking-[0.15em] text-[#4B165C] hover:bg-[#4B165C] hover:text-[#F7F2EA]"
// //           >
// //             CLEAR FILTERS
// //           </button>
// //         </div>
// //       ) : (
// //         <div className="space-y-20 sm:space-y-28">
// //           {visibleSections.map((section, sectionIndex) => {
// //             // Category pages and a single chosen class always show everything.
// //             const showEverything =
// //               Boolean(classes) ||
// //               activeClass !== "All" ||
// //               expanded.includes(section.key);

// //             const shown = showEverything
// //               ? section.items
// //               : section.items.slice(0, PER_CLASS_VISIBLE);

// //             const hidden = section.items.length - shown.length;

// //             return (
// //               <section
// //                 key={section.key}
// //                 id={`class-${section.key}`}
// //                 aria-labelledby={`class-title-${section.key}`}
// //                 className="scroll-mt-52"
// //               >
// //                 <Reveal direction="none">
// //                   <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
// //                     <div className="max-w-2xl">
// //                       <p className="text-[9px] font-medium tracking-[0.24em] text-[#7D8768] sm:text-[10px]">
// //                         {String(sectionIndex + 1).padStart(2, "0")} —{" "}
// //                         {section.items.length}{" "}
// //                         {section.items.length === 1 ? "PIECE" : "PIECES"}
// //                       </p>

// //                       <h2
// //                         id={`class-title-${section.key}`}
// //                         className="mt-3 font-serif text-3xl leading-[1.1] tracking-[-0.04em] text-[#4B165C] sm:text-4xl"
// //                       >
// //                         {section.name}
// //                       </h2>

// //                       <p className="mt-3 text-sm leading-7 text-[#7A685E]">
// //                         {section.blurb}
// //                       </p>
// //                     </div>

// //                     {!classes &&
// //                       activeClass === "All" &&
// //                       section.items.length > PER_CLASS_VISIBLE && (
// //                         <button
// //                           type="button"
// //                           onClick={() => toggleExpanded(section.key)}
// //                           className="group inline-flex items-center gap-3 self-start border-b border-[#B99A62] pb-2 text-[10px] font-semibold tracking-[0.17em] text-[#4B165C] transition-colors hover:text-[#7D8768] sm:self-auto"
// //                         >
// //                           {showEverything
// //                             ? "SHOW LESS"
// //                             : `SEE ALL ${section.items.length}`}
// //                           <ArrowUpRight
// //                             size={15}
// //                             className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
// //                           />
// //                         </button>
// //                       )}
// //                   </div>
// //                 </Reveal>

// //                 <div className="mb-8 mt-6 h-px w-full bg-gradient-to-r from-[#B99A62]/70 via-[#D8C8B7] to-transparent sm:mb-10" />

// //                 <div className={GRID_CLASS}>
// //                   {shown.map((p, i) => (
// //                     <Reveal key={p.id} delay={(i % 4) * 90}>
// //                       <ProductCard
// //                         product={p}
// //                         variant="overlay"
// //                         onAddToBag={onAddToBag}
// //                         isSaved={saved.includes(p.id)}
// //                         onToggleSaved={onToggleSaved}
// //                         go={go}
// //                       />
// //                     </Reveal>
// //                   ))}
// //                 </div>

// //                 {hidden > 0 && (
// //                   <div className="mt-12 flex justify-center">
// //                     <button
// //                       type="button"
// //                       onClick={() => toggleExpanded(section.key)}
// //                       className="group inline-flex items-center gap-4 border border-[#4B165C] px-9 py-4 text-[10px] font-semibold tracking-[0.16em] text-[#4B165C] transition-all duration-300 hover:bg-[#4B165C] hover:text-[#F7F2EA]"
// //                     >
// //                       SEE ALL {section.name.toUpperCase()} ({hidden} MORE)
// //                       <ArrowUpRight
// //                         size={15}
// //                         className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
// //                       />
// //                     </button>
// //                   </div>
// //                 )}
// //               </section>
// //             );
// //           })}
// //         </div>
// //       )}
// //     </div>
// //   );
// // }

// // /* -------------------------------------------------------------------------- */
// // /*  PAGE                                                                      */
// // /* -------------------------------------------------------------------------- */

// // export default function ProductLinePage({
// //   group,
// //   ...props
// // }: CommerceProps & { group?: string }) {
// //   const info = group ? GROUPS[group] : undefined;

// //   return (
// //     <section className="relative overflow-x-clip bg-[#EFE6DC] px-5 pb-24 pt-36 sm:px-10 sm:pt-44 lg:pb-32">
// //       <div className="pointer-events-none absolute -right-40 top-24 h-96 w-96 rounded-full border border-[#B99A62]/20" />

// //       <div className="relative mx-auto max-w-[1500px]">
// //         {/* Back to Home */}
// //         <button
// //           type="button"
// //           onClick={() => props.go("/")}
// //           className="group mb-10 inline-flex items-center gap-3 text-[10px] font-semibold tracking-[0.16em] text-[#4B165C] transition-colors duration-300 hover:text-[#9A8061]"
// //         >
// //           <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[#B99A62]/50 transition-all duration-300 group-hover:border-[#4B165C] group-hover:bg-[#4B165C] group-hover:text-[#F7F2EA]">
// //             <ArrowLeft size={15} />
// //           </span>

// //           BACK TO HOME
// //         </button>

// //         <Eyebrow>{info ? info.eyebrow : "THE FULL EDIT"}</Eyebrow>

// //         <h1 className="mt-6 font-serif text-5xl leading-[1.05] tracking-[-0.045em] text-[#4B165C] sm:text-6xl lg:text-7xl">
// //           {info ? info.title : "The Soft Edit"}
// //           <br />
// //           <em className="text-[#9A8061]">
// //             {info ? info.italic : "Product Line."}
// //           </em>
// //         </h1>

// //         <p className="mt-6 max-w-xl text-sm leading-8 text-[#7A685E] sm:text-base">
// //           {info
// //             ? info.blurb
// //             : "Everything that is available right now, arranged by collection. Hover for the details, tap the heart to save your favourites."}
// //         </p>

// //         <div className="mt-12">
// //           <ClassifiedProductLine {...props} classes={info?.classes} />
// //         </div>

// //         <div className="mt-20 flex flex-wrap items-center justify-center gap-4 text-center">
// //           <span className="h-px w-10 bg-[#B99A62]/70" />

// //           <p className="font-serif text-lg italic text-[#7D8768]">
// //             Live beautifully.
// //           </p>

// //           <span className="h-px w-10 bg-[#B99A62]/70" />
// //         </div>

// //         <div className="mt-6 text-center">
// //           <button
// //             type="button"
// //             onClick={() =>
// //               props.go(info ? "/product-line" : "/collection/" + slugify("Pots"))
// //             }
// //             className="inline-flex items-center gap-3 text-[10px] font-semibold tracking-[0.16em] text-[#4B165C]"
// //           >
// //             {info ? "VIEW THE FULL PRODUCT LINE" : "BROWSE BY COLLECTION"}
// //             <ArrowUpRight size={15} />
// //           </button>
// //         </div>
// //       </div>
// //     </section>
// //   );
// // }
// import { useEffect, useMemo, useState } from "react";
// import {
//   ArrowLeft,
//   ArrowUpRight,
//   Search,
//   SlidersHorizontal,
//   X,
// } from "lucide-react";

// import {
//   COLLECTIONS,
//   STORE_PRODUCTS,
//   slugify,
//   type StoreProduct,
// } from "../data/catalog";

// import {
//   Eyebrow,
//   ProductCard,
//   Reveal,
//   type CommerceProps,
// } from "../components/ui";

// /* -------------------------------------------------------------------------- */
// /*  AVAILABILITY                                                              */
// /* -------------------------------------------------------------------------- */

// /**
//  * A product is "available" when it has a name, a photo and is in stock.
//  * Anything else (blank rows, missing photos, sold-out items) is hidden from the
//  * product line, so customers only ever see items they can actually order.
//  * To sell something out, set its stock to 0 in data/catalog.ts.
//  */
// export function isAvailable(p: StoreProduct) {
//   return Boolean(p.name && p.name.trim()) && Boolean(p.image) && p.stock > 0;
// }

// const AVAILABLE_PRODUCTS = STORE_PRODUCTS.filter(isAvailable);

// /* -------------------------------------------------------------------------- */
// /*  CLASSES                                                                   */
// /*  The catalogue categories are too broad (most items sit under              */
// /*  "Self-care Basics"), so the product line groups items into these          */
// /*  classes by product name instead.                                          */
// /* -------------------------------------------------------------------------- */

// type ShopClass = { key: string; name: string; blurb: string };

// /** Display order of the classes on the page. */
// const SHOP_CLASSES: ShopClass[] = [
//   {
//     key: "skin",
//     name: "Skincare",
//     blurb: "Masks, toners, cleansers, serums and creams for a softer glow.",
//   },
//   {
//     key: "body",
//     name: "Bath & Body",
//     blurb: "Washes, scrubs, foot care and everyday bath rituals.",
//   },
//   {
//     key: "hair",
//     name: "Hair Care & Accessories",
//     blurb: "Bonnets, combs, oils and the little things that keep hair happy.",
//   },
//   {
//     key: "makeup",
//     name: "Makeup & Lashes",
//     blurb: "Glosses, lashes, liners and finishing touches.",
//   },
//   {
//     key: "candles",
//     name: "Candles",
//     blurb: "Light the mood, slow the evening.",
//   },
//   {
//     key: "fragrance",
//     name: "Home Fragrance & Diffusers",
//     blurb: "Room sprays, diffusers, oils and incense for a home that smells like you.",
//   },
//   {
//     key: "home",
//     name: "Home, Decor & Accessories",
//     blurb: "Little details, lived in beautifully.",
//   },
//   {
//     key: "tea",
//     name: "Tea, Coffee & Treats",
//     blurb: "A warm cup for the slow moments.",
//   },
//   {
//     key: "books",
//     name: "Books & Journals",
//     blurb: "A little inspiration for a softer everyday.",
//   },
// ];

// /** First matching rule wins, so the order matters. Anything unmatched goes to "home". */
// const CLASS_RULES: [string, RegExp][] = [
//   ["candles", /candle|flickering flame|aroma di rogito|bougie|calabash/i],
//   ["tea", /\b(tea|coffee|frappe|sweetener|mokate|twinings|loyd)\b/i],
//   ["books", /\b(journal|book|sketch)\b/i],
//   [
//     "makeup",
//     /lip ?gloss|glassy gloss|\bgloss\b|eyeliner|eyelash|lashes|press-on|nails|setting spray|makeup spray|blossomakeup/i,
//   ],
//   ["body", /hair & body fragrance/i],
//   ["skin", /facial towel|makeup remover/i],
//   [
//     "fragrance",
//     /fragranc|diffuser|room spray|air freshener|incense|fragrant disc|essential oil|lime oil|perfume oil|aroma/i,
//   ],
//   [
//     "hair",
//     /\bhair\b|bonnet|comb\b|brush|keratin|argan|olive oil|headband/i,
//   ],
//   ["body", /dr\.? ?teal|urea repair|oil gel/i],
//   [
//     "body",
//     /body|foot|socks|toes|hand balm|deodorant|bath|soap|razor|towel|cottonelle|scrub|crystals/i,
//   ],
//   [
//     "skin",
//     /mask|toner|serum|cleanser|cleansing balm|cream|creame|moisturi[sz]er|sunscreen|sun protection|\bsun\b|pore pad|\bpad\b|pimple|facial|lip treatment|ceramide|jelly|collagen|niacinamide|azelaic|kojic|vitamin c|eucerin|la ?roche|auva|\banua\b|joseon|\bboj\b|medicube|\btila\b/i,
//   ],
// ];

// function classKeyOf(p: StoreProduct): string {
//   const name = p.name.trim();
//   for (const [key, re] of CLASS_RULES) {
//     if (re.test(name)) return key;
//   }
//   return "home";
// }

// /**
//  * Header category pages (/product-line/<slug>). Each one shows every available
//  * product from the listed classes. Unknown slugs show the full product line.
//  */
// const GROUPS: Record<
//   string,
//   { eyebrow: string; title: string; italic: string; blurb: string; classes: string[] }
// > = {
//   skincare: {
//     eyebrow: "SHOP SKINCARE",
//     title: "Skincare",
//     italic: "Collection.",
//     blurb: "Every skincare piece that is available right now: masks, toners, cleansers, serums, creams and sun care.",
//     classes: ["skin"],
//   },
//   "home-decor": {
//     eyebrow: "SHOP HOME & DECOR",
//     title: "Home & Decor",
//     italic: "Collection.",
//     blurb: "Everything for a softer home: decor, candles, diffusers and the little details in between.",
//     classes: ["home", "candles", "fragrance"],
//   },
//   books: {
//     eyebrow: "SHOP BOOKS",
//     title: "Books &",
//     italic: "Journals.",
//     blurb: "Books and journals for slow mornings and quiet evenings.",
//     classes: ["books"],
//   },
// };

// const CLASS_BY_ID = new Map<number, string>(
//   AVAILABLE_PRODUCTS.map((p) => [p.id, classKeyOf(p)]),
// );

// const CLASS_NAME: Record<string, string> = Object.fromEntries(
//   SHOP_CLASSES.map((c) => [c.key, c.name]),
// );

// /* -------------------------------------------------------------------------- */
// /*  SEARCH (used by the header search box and the search results page)        */
// /* -------------------------------------------------------------------------- */

// /** Every available product whose name, category or class contains all the typed words. */
// export function searchProducts(query: string): StoreProduct[] {
//   const terms = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
//   if (terms.length === 0) return [];

//   const phrase = terms.join(" ");
//   const scored: { product: StoreProduct; score: number; order: number }[] = [];

//   AVAILABLE_PRODUCTS.forEach((product, order) => {
//     const name = product.name.trim().toLowerCase();
//     const category =
//       product.category === "Self-care Basics" ? "" : product.category;
//     const haystack = `${name} ${category} ${
//       CLASS_NAME[CLASS_BY_ID.get(product.id) ?? "home"]
//     }`.toLowerCase();

//     if (!terms.every((term) => haystack.includes(term))) return;

//     // Best matches first: name starts with it, name contains it, then the rest.
//     const score = name.startsWith(phrase) ? 0 : name.includes(phrase) ? 1 : 2;
//     scored.push({ product, score, order });
//   });

//   return scored
//     .sort((a, b) => a.score - b.score || a.order - b.order)
//     .map((item) => item.product);
// }

// /* -------------------------------------------------------------------------- */
// /*  SHARED BITS                                                               */
// /* -------------------------------------------------------------------------- */

// type Sort = "featured" | "low" | "high" | "az";

// // 6 rows x 4 per row (used by the single-category grid)
// const INITIAL_VISIBLE = 24;

// // Items shown per class before "See all" (2 rows of 4 on desktop)
// const PER_CLASS_VISIBLE = 8;

// const PRICE_BANDS: [string, number, number][] = [
//   ["Any price", 0, Infinity],
//   ["Under ₦10,000", 0, 10000],
//   ["₦10,000 – ₦20,000", 10000, 20000],
//   ["₦20,000 – ₦40,000", 20000, 40000],
//   ["Over ₦40,000", 40000, Infinity],
// ];

// const SELECT_CLASS =
//   "min-h-12 border border-[#D8C8B7] bg-[#F7F2EA] px-4 text-xs text-[#5A4037] outline-none transition-colors focus:border-[#4B165C]";

// const GRID_CLASS =
//   "grid grid-cols-2 gap-x-3 gap-y-10 sm:gap-x-5 sm:gap-y-14 lg:grid-cols-4";

// function sortList(list: StoreProduct[], sort: Sort) {
//   if (sort === "low") return [...list].sort((a, b) => a.price - b.price);
//   if (sort === "high") return [...list].sort((a, b) => b.price - a.price);
//   if (sort === "az") return [...list].sort((a, b) => a.name.localeCompare(b.name));
//   return list;
// }

// /* -------------------------------------------------------------------------- */
// /*  FilterableGrid — flat grid, used by every collection page                 */
// /* -------------------------------------------------------------------------- */

// /** Searchable, filterable, sortable grid. Used by every collection page. */
// export function FilterableGrid({
//   fixedCategory,
//   onAddToBag,
//   saved,
//   onToggleSaved,
//   go,
// }: CommerceProps & { fixedCategory?: string }) {
//   const [q, setQ] = useState("");
//   const [cat, setCat] = useState(fixedCategory ?? "All");
//   const [sort, setSort] = useState<Sort>("featured");
//   const [band, setBand] = useState(0);
//   const [onlyNew, setOnlyNew] = useState(false);
//   const [showAll, setShowAll] = useState(false);

//   const results = useMemo(() => {
//     const term = q.trim().toLowerCase();
//     const [, lo, hi] = PRICE_BANDS[band];

//     const list = AVAILABLE_PRODUCTS.filter((p) => {
//       if (fixedCategory && p.category !== fixedCategory) return false;
//       if (!fixedCategory && cat !== "All" && p.category !== cat) return false;

//       if (
//         term &&
//         !`${p.name} ${p.category} ${p.tag ?? ""}`.toLowerCase().includes(term)
//       ) {
//         return false;
//       }

//       if (p.price < lo || p.price >= hi) return false;
//       if (onlyNew && p.tag !== "NEW") return false;

//       return true;
//     });

//     return sortList(list, sort);
//   }, [q, cat, sort, band, onlyNew, fixedCategory]);

//   // Go back to the first 24 whenever the filters change.
//   useEffect(() => {
//     setShowAll(false);
//   }, [q, cat, sort, band, onlyNew, fixedCategory]);

//   const displayed = showAll ? results : results.slice(0, INITIAL_VISIBLE);
//   const hiddenCount = results.length - displayed.length;

//   const hasFilters =
//     q ||
//     (!fixedCategory && cat !== "All") ||
//     band !== 0 ||
//     onlyNew ||
//     sort !== "featured";

//   function reset() {
//     setQ("");
//     setCat(fixedCategory ?? "All");
//     setSort("featured");
//     setBand(0);
//     setOnlyNew(false);
//     setShowAll(false);
//   }

//   return (
//     <div>
//       <div className="border-y border-[#E6D9CA] py-6">
//         <div className="flex flex-col gap-4 lg:flex-row lg:items-center">
//           <label className="relative flex-1">
//             <span className="sr-only">Search products</span>

//             <Search
//               size={18}
//               className="absolute left-4 top-1/2 -translate-y-1/2 text-[#9A8061]"
//             />

//             <input
//               type="search"
//               value={q}
//               onChange={(e) => setQ(e.target.value)}
//               placeholder="Search skincare, candles, hair, fragrance…"
//               className="min-h-12 w-full border border-[#D8C8B7] bg-[#F7F2EA] pl-11 pr-4 text-sm text-[#5A4037] outline-none transition-all placeholder:text-[#98877D] focus:border-[#4B165C] focus:ring-2 focus:ring-[#4B165C]/10"
//             />
//           </label>

//           <div className="flex flex-wrap items-center gap-3">
//             <SlidersHorizontal
//               size={17}
//               className="hidden text-[#9A8061] sm:block"
//             />

//             <select
//               aria-label="Price"
//               value={band}
//               onChange={(e) => setBand(Number(e.target.value))}
//               className={SELECT_CLASS}
//             >
//               {PRICE_BANDS.map(([label], i) => (
//                 <option key={label} value={i}>
//                   {label}
//                 </option>
//               ))}
//             </select>

//             <select
//               aria-label="Sort"
//               value={sort}
//               onChange={(e) => setSort(e.target.value as Sort)}
//               className={SELECT_CLASS}
//             >
//               <option value="featured">Featured</option>
//               <option value="low">Price: low to high</option>
//               <option value="high">Price: high to low</option>
//               <option value="az">Name: A to Z</option>
//             </select>

//             <button
//               type="button"
//               aria-pressed={onlyNew}
//               onClick={() => setOnlyNew((v) => !v)}
//               className={`min-h-12 border px-5 text-[10px] font-semibold tracking-[0.14em] transition-all duration-300 ${
//                 onlyNew
//                   ? "border-[#4B165C] bg-[#4B165C] text-[#F7F2EA]"
//                   : "border-[#D8C8B7] text-[#6D594D] hover:border-[#4B165C] hover:text-[#4B165C]"
//               }`}
//             >
//               NEW IN
//             </button>
//           </div>
//         </div>

//         {!fixedCategory && (
//           <div className="mt-5 flex flex-wrap gap-2">
//             {["All", ...COLLECTIONS.map((c) => c.name)].map((name) => (
//               <button
//                 key={name}
//                 type="button"
//                 onClick={() => setCat(name)}
//                 aria-pressed={cat === name}
//                 className={`rounded-full border px-4 py-2.5 text-[10px] transition-all duration-300 sm:text-xs ${
//                   cat === name
//                     ? "border-[#4B165C] bg-[#4B165C] text-[#F7F2EA] shadow-md"
//                     : "border-[#CDBBAA] bg-[#F7F2EA]/60 text-[#6D594D] hover:border-[#4B165C] hover:text-[#4B165C]"
//                 }`}
//               >
//                 {name}
//               </button>
//             ))}
//           </div>
//         )}
//       </div>

//       <div className="flex items-center justify-between py-5 text-xs text-[#89766A]">
//         <p>
//           Showing{" "}
//           <span className="font-semibold text-[#4B165C]">
//             {displayed.length}
//           </span>{" "}
//           of{" "}
//           <span className="font-semibold text-[#4B165C]">
//             {results.length}
//           </span>{" "}
//           lovely {results.length === 1 ? "find" : "finds"}
//         </p>

//         {hasFilters && (
//           <button
//             type="button"
//             onClick={reset}
//             className="flex items-center gap-1.5 text-[#4B165C] underline underline-offset-4"
//           >
//             <X size={13} />
//             Clear filters
//           </button>
//         )}
//       </div>

//       {results.length === 0 ? (
//         <div className="py-20 text-center">
//           <p className="font-serif text-3xl italic text-[#4B165C]">
//             Nothing quite like that, yet.
//           </p>

//           <p className="mt-3 text-sm text-[#89766A]">
//             Try another word or clear your filters.
//           </p>

//           <button
//             type="button"
//             onClick={reset}
//             className="mt-7 border border-[#4B165C] px-7 py-4 text-[10px] font-semibold tracking-[0.15em] text-[#4B165C] hover:bg-[#4B165C] hover:text-[#F7F2EA]"
//           >
//             CLEAR FILTERS
//           </button>
//         </div>
//       ) : (
//         <>
//           <div className={GRID_CLASS}>
//             {displayed.map((p, i) => (
//               <Reveal key={p.id} delay={(i % 4) * 90}>
//                 <ProductCard
//                   product={p}
//                   variant="overlay"
//                   onAddToBag={onAddToBag}
//                   isSaved={saved.includes(p.id)}
//                   onToggleSaved={onToggleSaved}
//                   go={go}
//                 />
//               </Reveal>
//             ))}
//           </div>

//           {hiddenCount > 0 && (
//             <div className="mt-14 flex justify-center">
//               <button
//                 type="button"
//                 onClick={() => setShowAll(true)}
//                 className="group inline-flex items-center gap-4 border border-[#4B165C] px-9 py-4 text-[10px] font-semibold tracking-[0.16em] text-[#4B165C] transition-all duration-300 hover:bg-[#4B165C] hover:text-[#F7F2EA]"
//               >
//                 SEE MORE ({hiddenCount})
//                 <ArrowUpRight
//                   size={15}
//                   className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
//                 />
//               </button>
//             </div>
//           )}
//         </>
//       )}
//     </div>
//   );
// }

// /* -------------------------------------------------------------------------- */
// /*  ClassifiedProductLine — the full product line, arranged in classes        */
// /* -------------------------------------------------------------------------- */

// function ClassifiedProductLine({
//   onAddToBag,
//   saved,
//   onToggleSaved,
//   go,
//   classes,
// }: CommerceProps & { classes?: string[] }) {
//   const [q, setQ] = useState("");
//   const [activeClass, setActiveClass] = useState("All");
//   const [sort, setSort] = useState<Sort>("featured");
//   const [band, setBand] = useState(0);
//   const [onlyNew, setOnlyNew] = useState(false);
//   const [expanded, setExpanded] = useState<string[]>([]);

//   // Available items that match the search, price and "new in" filters.
//   const filtered = useMemo(() => {
//     const term = q.trim().toLowerCase();
//     const [, lo, hi] = PRICE_BANDS[band];

//     return AVAILABLE_PRODUCTS.filter((p) => {
//       if (classes && !classes.includes(CLASS_BY_ID.get(p.id) ?? "home")) {
//         return false;
//       }

//       if (
//         term &&
//         !`${p.name} ${p.category} ${p.tag ?? ""} ${
//           CLASS_NAME[CLASS_BY_ID.get(p.id) ?? "home"]
//         }`
//           .toLowerCase()
//           .includes(term)
//       ) {
//         return false;
//       }

//       if (p.price < lo || p.price >= hi) return false;
//       if (onlyNew && p.tag !== "NEW") return false;

//       return true;
//     });
//   }, [q, band, onlyNew, classes]);

//   // One section per class, each sorted on its own.
//   const sections = useMemo(
//     () =>
//       SHOP_CLASSES.map((c) => ({
//         ...c,
//         items: sortList(
//           filtered.filter((p) => CLASS_BY_ID.get(p.id) === c.key),
//           sort,
//         ),
//       })).filter((s) => s.items.length > 0),
//     [filtered, sort],
//   );

//   const total = sections.reduce((sum, s) => sum + s.items.length, 0);

//   // If the chosen class has no results any more, fall back to showing everything.
//   const classIsEmpty =
//     activeClass !== "All" && !sections.some((s) => s.key === activeClass);

//   useEffect(() => {
//     if (classIsEmpty) setActiveClass("All");
//   }, [classIsEmpty]);

//   const visibleSections =
//     activeClass === "All"
//       ? sections
//       : sections.filter((s) => s.key === activeClass);

//   const hasFilters =
//     q !== "" ||
//     activeClass !== "All" ||
//     band !== 0 ||
//     onlyNew ||
//     sort !== "featured";

//   function reset() {
//     setQ("");
//     setActiveClass("All");
//     setSort("featured");
//     setBand(0);
//     setOnlyNew(false);
//     setExpanded([]);
//   }

//   function toggleExpanded(key: string) {
//     setExpanded((current) =>
//       current.includes(key)
//         ? current.filter((k) => k !== key)
//         : [...current, key],
//     );
//   }

//   const chipClass = (active: boolean) =>
//     `shrink-0 rounded-full border px-4 py-2.5 text-[10px] transition-all duration-300 sm:text-xs ${
//       active
//         ? "border-[#4B165C] bg-[#4B165C] text-[#F7F2EA] shadow-md"
//         : "border-[#CDBBAA] bg-[#F7F2EA]/80 text-[#6D594D] hover:border-[#4B165C] hover:text-[#4B165C]"
//     }`;

//   return (
//     <div>
//       {/* SEARCH + FILTERS */}
//       <div className="border-t border-[#E6D9CA] py-6">
//         <div className="flex flex-col gap-4 lg:flex-row lg:items-center">
//           <label className="relative flex-1">
//             <span className="sr-only">Search products</span>

//             <Search
//               size={18}
//               className="absolute left-4 top-1/2 -translate-y-1/2 text-[#9A8061]"
//             />

//             <input
//               type="search"
//               value={q}
//               onChange={(e) => setQ(e.target.value)}
//               placeholder="Search skincare, candles, hair, fragrance…"
//               className="min-h-12 w-full border border-[#D8C8B7] bg-[#F7F2EA] pl-11 pr-4 text-sm text-[#5A4037] outline-none transition-all placeholder:text-[#98877D] focus:border-[#4B165C] focus:ring-2 focus:ring-[#4B165C]/10"
//             />
//           </label>

//           <div className="flex flex-wrap items-center gap-3">
//             <SlidersHorizontal
//               size={17}
//               className="hidden text-[#9A8061] sm:block"
//             />

//             <select
//               aria-label="Price"
//               value={band}
//               onChange={(e) => setBand(Number(e.target.value))}
//               className={SELECT_CLASS}
//             >
//               {PRICE_BANDS.map(([label], i) => (
//                 <option key={label} value={i}>
//                   {label}
//                 </option>
//               ))}
//             </select>

//             <select
//               aria-label="Sort"
//               value={sort}
//               onChange={(e) => setSort(e.target.value as Sort)}
//               className={SELECT_CLASS}
//             >
//               <option value="featured">Featured</option>
//               <option value="low">Price: low to high</option>
//               <option value="high">Price: high to low</option>
//               <option value="az">Name: A to Z</option>
//             </select>

//             <button
//               type="button"
//               aria-pressed={onlyNew}
//               onClick={() => setOnlyNew((v) => !v)}
//               className={`min-h-12 border px-5 text-[10px] font-semibold tracking-[0.14em] transition-all duration-300 ${
//                 onlyNew
//                   ? "border-[#4B165C] bg-[#4B165C] text-[#F7F2EA]"
//                   : "border-[#D8C8B7] text-[#6D594D] hover:border-[#4B165C] hover:text-[#4B165C]"
//               }`}
//             >
//               NEW IN
//             </button>
//           </div>
//         </div>
//       </div>

//       {/* CLASS CHIPS (stay under the header while scrolling) */}
//       {(!classes || classes.length > 1) && (
//       <div className="sticky top-[76px] z-30 -mx-5 border-y border-[#E6D9CA] bg-[#EFE6DC]/95 px-5 py-3 backdrop-blur-md sm:top-[94px] sm:-mx-10 sm:px-10 lg:top-[108px]">
//         <div
//           className="flex gap-2 overflow-x-auto pb-1"
//           style={{ scrollbarWidth: "none" }}
//         >
//           <button
//             type="button"
//             onClick={() => setActiveClass("All")}
//             aria-pressed={activeClass === "All"}
//             className={chipClass(activeClass === "All")}
//           >
//             All ({total})
//           </button>

//           {sections.map((s) => (
//             <button
//               key={s.key}
//               type="button"
//               onClick={() => setActiveClass(s.key)}
//               aria-pressed={activeClass === s.key}
//               className={chipClass(activeClass === s.key)}
//             >
//               {s.name} ({s.items.length})
//             </button>
//           ))}
//         </div>
//       </div>
//       )}

//       <div className="flex items-center justify-between py-5 text-xs text-[#89766A]">
//         <p>
//           <span className="font-semibold text-[#4B165C]">{total}</span> lovely{" "}
//           {total === 1 ? "find" : "finds"} in{" "}
//           <span className="font-semibold text-[#4B165C]">
//             {visibleSections.length}
//           </span>{" "}
//           {visibleSections.length === 1 ? "collection" : "collections"}
//         </p>

//         {hasFilters && (
//           <button
//             type="button"
//             onClick={reset}
//             className="flex items-center gap-1.5 text-[#4B165C] underline underline-offset-4"
//           >
//             <X size={13} />
//             Clear filters
//           </button>
//         )}
//       </div>

//       {/* SECTIONS */}
//       {total === 0 ? (
//         <div className="py-20 text-center">
//           <p className="font-serif text-3xl italic text-[#4B165C]">
//             Nothing quite like that, yet.
//           </p>

//           <p className="mt-3 text-sm text-[#89766A]">
//             Try another word or clear your filters.
//           </p>

//           <button
//             type="button"
//             onClick={reset}
//             className="mt-7 border border-[#4B165C] px-7 py-4 text-[10px] font-semibold tracking-[0.15em] text-[#4B165C] hover:bg-[#4B165C] hover:text-[#F7F2EA]"
//           >
//             CLEAR FILTERS
//           </button>
//         </div>
//       ) : (
//         <div className="space-y-20 sm:space-y-28">
//           {visibleSections.map((section, sectionIndex) => {
//             // Category pages and a single chosen class always show everything.
//             const showEverything =
//               Boolean(classes) ||
//               activeClass !== "All" ||
//               expanded.includes(section.key);

//             const shown = showEverything
//               ? section.items
//               : section.items.slice(0, PER_CLASS_VISIBLE);

//             const hidden = section.items.length - shown.length;

//             return (
//               <section
//                 key={section.key}
//                 id={`class-${section.key}`}
//                 aria-labelledby={`class-title-${section.key}`}
//                 className="scroll-mt-52"
//               >
//                 <Reveal direction="none">
//                   <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
//                     <div className="max-w-2xl">
//                       <p className="text-[9px] font-medium tracking-[0.24em] text-[#7D8768] sm:text-[10px]">
//                         {String(sectionIndex + 1).padStart(2, "0")} —{" "}
//                         {section.items.length}{" "}
//                         {section.items.length === 1 ? "PIECE" : "PIECES"}
//                       </p>

//                       <h2
//                         id={`class-title-${section.key}`}
//                         className="mt-3 font-serif text-3xl leading-[1.1] tracking-[-0.04em] text-[#4B165C] sm:text-4xl"
//                       >
//                         {section.name}
//                       </h2>

//                       <p className="mt-3 text-sm leading-7 text-[#7A685E]">
//                         {section.blurb}
//                       </p>
//                     </div>

//                     {!classes &&
//                       activeClass === "All" &&
//                       section.items.length > PER_CLASS_VISIBLE && (
//                         <button
//                           type="button"
//                           onClick={() => toggleExpanded(section.key)}
//                           className="group inline-flex items-center gap-3 self-start border-b border-[#B99A62] pb-2 text-[10px] font-semibold tracking-[0.17em] text-[#4B165C] transition-colors hover:text-[#7D8768] sm:self-auto"
//                         >
//                           {showEverything
//                             ? "SHOW LESS"
//                             : `SEE ALL ${section.items.length}`}
//                           <ArrowUpRight
//                             size={15}
//                             className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
//                           />
//                         </button>
//                       )}
//                   </div>
//                 </Reveal>

//                 <div className="mb-8 mt-6 h-px w-full bg-gradient-to-r from-[#B99A62]/70 via-[#D8C8B7] to-transparent sm:mb-10" />

//                 <div className={GRID_CLASS}>
//                   {shown.map((p, i) => (
//                     <Reveal key={p.id} delay={(i % 4) * 90}>
//                       <ProductCard
//                         product={p}
//                         variant="overlay"
//                         onAddToBag={onAddToBag}
//                         isSaved={saved.includes(p.id)}
//                         onToggleSaved={onToggleSaved}
//                         go={go}
//                       />
//                     </Reveal>
//                   ))}
//                 </div>

//                 {hidden > 0 && (
//                   <div className="mt-12 flex justify-center">
//                     <button
//                       type="button"
//                       onClick={() => toggleExpanded(section.key)}
//                       className="group inline-flex items-center gap-4 border border-[#4B165C] px-9 py-4 text-[10px] font-semibold tracking-[0.16em] text-[#4B165C] transition-all duration-300 hover:bg-[#4B165C] hover:text-[#F7F2EA]"
//                     >
//                       SEE ALL {section.name.toUpperCase()} ({hidden} MORE)
//                       <ArrowUpRight
//                         size={15}
//                         className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
//                       />
//                     </button>
//                   </div>
//                 )}
//               </section>
//             );
//           })}
//         </div>
//       )}
//     </div>
//   );
// }

// /* -------------------------------------------------------------------------- */
// /*  SEARCH RESULTS PAGE  (/search?q=...)                                      */
// /* -------------------------------------------------------------------------- */

// export function SearchResultsPage({
//   query,
//   onAddToBag,
//   saved,
//   onToggleSaved,
//   go,
// }: CommerceProps & { query: string }) {
//   const [sort, setSort] = useState<Sort>("featured");
//   const [band, setBand] = useState(0);
//   const [activeClass, setActiveClass] = useState("All");

//   const matches = useMemo(() => searchProducts(query), [query]);

//   // Price filter first, so the class counts always match what will be shown.
//   const inBand = useMemo(() => {
//     const [, lo, hi] = PRICE_BANDS[band];
//     return matches.filter((p) => p.price >= lo && p.price < hi);
//   }, [matches, band]);

//   const classCounts = SHOP_CLASSES.map((c) => ({
//     ...c,
//     count: inBand.filter((p) => CLASS_BY_ID.get(p.id) === c.key).length,
//   })).filter((c) => c.count > 0);

//   const effectiveClass = classCounts.some((c) => c.key === activeClass)
//     ? activeClass
//     : "All";

//   const results = useMemo(() => {
//     const list =
//       effectiveClass === "All"
//         ? inBand
//         : inBand.filter((p) => CLASS_BY_ID.get(p.id) === effectiveClass);

//     // "Featured" keeps the best-match order from the search.
//     return sortList(list, sort);
//   }, [inBand, effectiveClass, sort]);

//   const trimmed = query.trim();

//   const chipClass = (active: boolean) =>
//     `shrink-0 rounded-full border px-4 py-2.5 text-[10px] transition-all duration-300 sm:text-xs ${
//       active
//         ? "border-[#4B165C] bg-[#4B165C] text-[#F7F2EA] shadow-md"
//         : "border-[#CDBBAA] bg-[#F7F2EA]/80 text-[#6D594D] hover:border-[#4B165C] hover:text-[#4B165C]"
//     }`;

//   const suggestions: [string, string][] = [
//     ["Skincare", "/product-line/skincare"],
//     ["Home & Decor", "/product-line/home-decor"],
//     ["Books", "/product-line/books"],
//     ["Full product line", "/product-line"],
//   ];

//   return (
//     <section className="relative min-h-[70vh] overflow-x-clip bg-[#EFE6DC] px-5 pb-24 pt-36 sm:px-10 sm:pt-44 lg:pb-32">
//       <div className="relative mx-auto max-w-[1500px]">
//         <button
//           type="button"
//           onClick={() => go("/product-line")}
//           className="group mb-10 inline-flex items-center gap-3 text-[10px] font-semibold tracking-[0.16em] text-[#4B165C] transition-colors duration-300 hover:text-[#9A8061]"
//         >
//           <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[#B99A62]/50 transition-all duration-300 group-hover:border-[#4B165C] group-hover:bg-[#4B165C] group-hover:text-[#F7F2EA]">
//             <ArrowLeft size={15} />
//           </span>
//           BACK TO PRODUCT LINE
//         </button>

//         <Eyebrow>SEARCH RESULTS</Eyebrow>

//         <h1 className="mt-6 font-serif text-4xl leading-[1.1] tracking-[-0.04em] text-[#4B165C] sm:text-5xl lg:text-6xl">
//           {trimmed ? (
//             <>
//               Results for{" "}
//               <em className="break-words text-[#9A8061]">“{trimmed}”</em>
//             </>
//           ) : (
//             <>
//               Search <em className="text-[#9A8061]">the store.</em>
//             </>
//           )}
//         </h1>

//         {trimmed && (
//           <p className="mt-5 text-sm text-[#7A685E]">
//             <span className="font-semibold text-[#4B165C]">{matches.length}</span>{" "}
//             {matches.length === 1 ? "product" : "products"} found
//           </p>
//         )}

//         {matches.length > 0 && (
//           <>
//             <div className="mt-10 border-t border-[#E6D9CA] py-6">
//               <div className="flex flex-wrap items-center gap-3">
//                 <SlidersHorizontal
//                   size={17}
//                   className="hidden text-[#9A8061] sm:block"
//                 />

//                 <select
//                   aria-label="Price"
//                   value={band}
//                   onChange={(e) => setBand(Number(e.target.value))}
//                   className={SELECT_CLASS}
//                 >
//                   {PRICE_BANDS.map(([label], i) => (
//                     <option key={label} value={i}>
//                       {label}
//                     </option>
//                   ))}
//                 </select>

//                 <select
//                   aria-label="Sort"
//                   value={sort}
//                   onChange={(e) => setSort(e.target.value as Sort)}
//                   className={SELECT_CLASS}
//                 >
//                   <option value="featured">Best match</option>
//                   <option value="low">Price: low to high</option>
//                   <option value="high">Price: high to low</option>
//                   <option value="az">Name: A to Z</option>
//                 </select>
//               </div>

//               {classCounts.length > 1 && (
//                 <div className="mt-5 flex flex-wrap gap-2">
//                   <button
//                     type="button"
//                     onClick={() => setActiveClass("All")}
//                     aria-pressed={effectiveClass === "All"}
//                     className={chipClass(effectiveClass === "All")}
//                   >
//                     All ({inBand.length})
//                   </button>

//                   {classCounts.map((c) => (
//                     <button
//                       key={c.key}
//                       type="button"
//                       onClick={() => setActiveClass(c.key)}
//                       aria-pressed={effectiveClass === c.key}
//                       className={chipClass(effectiveClass === c.key)}
//                     >
//                       {c.name} ({c.count})
//                     </button>
//                   ))}
//                 </div>
//               )}
//             </div>

//             {results.length === 0 ? (
//               <div className="py-16 text-center">
//                 <p className="font-serif text-2xl italic text-[#4B165C]">
//                   Nothing in that price range.
//                 </p>
//                 <button
//                   type="button"
//                   onClick={() => setBand(0)}
//                   className="mt-6 border border-[#4B165C] px-7 py-4 text-[10px] font-semibold tracking-[0.15em] text-[#4B165C] hover:bg-[#4B165C] hover:text-[#F7F2EA]"
//                 >
//                   ANY PRICE
//                 </button>
//               </div>
//             ) : (
//               <div className={`mt-4 ${GRID_CLASS}`}>
//                 {results.map((p, i) => (
//                   <Reveal key={p.id} delay={(i % 4) * 90}>
//                     <ProductCard
//                       product={p}
//                       variant="overlay"
//                       onAddToBag={onAddToBag}
//                       isSaved={saved.includes(p.id)}
//                       onToggleSaved={onToggleSaved}
//                       go={go}
//                     />
//                   </Reveal>
//                 ))}
//               </div>
//             )}
//           </>
//         )}

//         {matches.length === 0 && (
//           <div className="mt-14 max-w-xl">
//             <p className="font-serif text-3xl italic text-[#4B165C]">
//               {trimmed ? "We couldn't find a match." : "What are you looking for?"}
//             </p>

//             <p className="mt-4 text-sm leading-7 text-[#7A685E]">
//               {trimmed
//                 ? "Check the spelling, try a shorter word, or browse one of our collections instead."
//                 : "Type a product, brand or category in the search box above, or browse a collection."}
//             </p>

//             <div className="mt-8 flex flex-wrap gap-3">
//               {suggestions.map(([label, path]) => (
//                 <button
//                   key={path}
//                   type="button"
//                   onClick={() => go(path)}
//                   className="inline-flex items-center gap-3 border border-[#4B165C] px-6 py-3.5 text-[10px] font-semibold tracking-[0.15em] text-[#4B165C] transition-all duration-300 hover:bg-[#4B165C] hover:text-[#F7F2EA]"
//                 >
//                   {label.toUpperCase()}
//                   <ArrowUpRight size={14} />
//                 </button>
//               ))}
//             </div>
//           </div>
//         )}
//       </div>
//     </section>
//   );
// }

// /* -------------------------------------------------------------------------- */
// /*  PAGE                                                                      */
// /* -------------------------------------------------------------------------- */

// export default function ProductLinePage({
//   group,
//   ...props
// }: CommerceProps & { group?: string }) {
//   const info = group ? GROUPS[group] : undefined;

//   return (
//     <section className="relative overflow-x-clip bg-[#EFE6DC] px-5 pb-24 pt-36 sm:px-10 sm:pt-44 lg:pb-32">
//       <div className="pointer-events-none absolute -right-40 top-24 h-96 w-96 rounded-full border border-[#B99A62]/20" />

//       <div className="relative mx-auto max-w-[1500px]">
//         {/* Back to Home */}
//         <button
//           type="button"
//           onClick={() => props.go("/")}
//           className="group mb-10 inline-flex items-center gap-3 text-[10px] font-semibold tracking-[0.16em] text-[#4B165C] transition-colors duration-300 hover:text-[#9A8061]"
//         >
//           <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[#B99A62]/50 transition-all duration-300 group-hover:border-[#4B165C] group-hover:bg-[#4B165C] group-hover:text-[#F7F2EA]">
//             <ArrowLeft size={15} />
//           </span>

//           BACK TO HOME
//         </button>

//         <Eyebrow>{info ? info.eyebrow : "THE FULL EDIT"}</Eyebrow>

//         <h1 className="mt-6 font-serif text-5xl leading-[1.05] tracking-[-0.045em] text-[#4B165C] sm:text-6xl lg:text-7xl">
//           {info ? info.title : "The Soft Edit"}
//           <br />
//           <em className="text-[#9A8061]">
//             {info ? info.italic : "Product Line."}
//           </em>
//         </h1>

//         <p className="mt-6 max-w-xl text-sm leading-8 text-[#7A685E] sm:text-base">
//           {info
//             ? info.blurb
//             : "Everything that is available right now, arranged by collection. Hover for the details, tap the heart to save your favourites."}
//         </p>

//         <div className="mt-12">
//           <ClassifiedProductLine {...props} classes={info?.classes} />
//         </div>

//         <div className="mt-20 flex flex-wrap items-center justify-center gap-4 text-center">
//           <span className="h-px w-10 bg-[#B99A62]/70" />

//           <p className="font-serif text-lg italic text-[#7D8768]">
//             Live beautifully.
//           </p>

//           <span className="h-px w-10 bg-[#B99A62]/70" />
//         </div>

//         <div className="mt-6 text-center">
//           <button
//             type="button"
//             onClick={() =>
//               props.go(info ? "/product-line" : "/collection/" + slugify("Pots"))
//             }
//             className="inline-flex items-center gap-3 text-[10px] font-semibold tracking-[0.16em] text-[#4B165C]"
//           >
//             {info ? "VIEW THE FULL PRODUCT LINE" : "BROWSE BY COLLECTION"}
//             <ArrowUpRight size={15} />
//           </button>
//         </div>
//       </div>
//     </section>
//   );
// }

import { useEffect, useMemo, useState } from "react";
import {
  ArrowLeft,
  ArrowUpRight,
  Search,
  SlidersHorizontal,
  X,
} from "lucide-react";

import {
  COLLECTIONS,
  STORE_PRODUCTS,
  slugify,
  type StoreProduct,
} from "../data/catalog";

import {
  Eyebrow,
  ProductCard,
  Reveal,
  type CommerceProps,
} from "../components/ui";

/* -------------------------------------------------------------------------- */
/*  AVAILABILITY                                                              */
/* -------------------------------------------------------------------------- */

/**
 * A product is "available" when it has a name, a photo and is in stock.
 * Anything else (blank rows, missing photos, sold-out items) is hidden from the
 * product line, so customers only ever see items they can actually order.
 * To sell something out, set its stock to 0 in data/catalog.ts.
 */
export function isAvailable(p: StoreProduct) {
  return Boolean(p.name && p.name.trim()) && Boolean(p.image) && p.stock > 0;
}

const AVAILABLE_PRODUCTS = STORE_PRODUCTS.filter(isAvailable);

/* -------------------------------------------------------------------------- */
/*  CLASSES                                                                   */
/*  The product line groups the catalogue categories into these classes.      */
/* -------------------------------------------------------------------------- */

type ShopClass = { key: string; name: string; blurb: string };

/** Display order of the classes on the page. */
const SHOP_CLASSES: ShopClass[] = [
  {
    key: "skin",
    name: "Skincare",
    blurb: "Masks, toners, cleansers, serums and creams for a softer glow.",
  },
  {
    key: "body",
    name: "Bath & Body",
    blurb: "Washes, scrubs, foot care and everyday bath rituals.",
  },
  {
    key: "hair",
    name: "Hair Care & Accessories",
    blurb: "Bonnets, combs, oils and the little things that keep hair happy.",
  },
  {
    key: "makeup",
    name: "Makeup & Lashes",
    blurb: "Glosses, lashes, liners and finishing touches.",
  },
  {
    key: "candles",
    name: "Candles",
    blurb: "Light the mood, slow the evening.",
  },
  {
    key: "fragrance",
    name: "Home Fragrance & Diffusers",
    blurb: "Room sprays, diffusers, oils and incense for a home that smells like you.",
  },
  {
    key: "kitchen",
    name: "Kitchen & Dining",
    blurb: "Mugs, jugs, plates and lovely pieces for your table.",
  },
  {
    key: "home",
    name: "Home & Decor",
    blurb: "Little details, lived in beautifully.",
  },
  {
    key: "tea",
    name: "Tea, Coffee & Treats",
    blurb: "A warm cup for the slow moments.",
  },
  {
    key: "books",
    name: "Books & Journals",
    blurb: "A little inspiration for a softer everyday.",
  },
];

/** Which group each catalogue category belongs to. Categories come from data/catalog.ts. */
const CLASS_BY_CATEGORY: Record<string, string> = {
  "Cleansers": "skin",
  "Face Creams": "skin",
  "Serums": "skin",
  "Toners": "skin",
  "Sun Care": "skin",
  "Masks & Treatments": "skin",
  "Eye Care": "skin",
  "Bath & Body": "body",
  "Body Care": "body",
  "Body Wash": "body",
  "Self-care Accessories": "body",
  "Haircare & Accessories": "hair",
  "Makeup & Beauty Accessories": "makeup",
  "Lip Care": "makeup",
  "Candles": "candles",
  "Home Fragrance": "fragrance",
  "Kitchen & Dining": "kitchen",
  "Home Decor": "home",
  "Accessories": "home",
  "Miscellaneous": "home",
  "Wellness & Pantry": "tea",
  "Books & Journals": "books",
};

function classKeyOf(p: StoreProduct): string {
  return CLASS_BY_CATEGORY[p.category.trim()] ?? "home";
}

/**
 * Category pages (/product-line/<slug>), used by the header links and the Featured
 * Collections cards. Each page shows only the products of its own class.
 * Unknown slugs show the full product line.
 */
const GROUPS: Record<
  string,
  { eyebrow: string; title: string; italic: string; blurb: string; classes: string[] }
> = {
  skincare: {
    eyebrow: "SHOP SKINCARE",
    title: "Skincare",
    italic: "Collection.",
    blurb: "Every skincare piece that is available right now: masks, toners, cleansers, serums, creams and sun care.",
    classes: ["skin"],
  },
  "bath-body": {
    eyebrow: "SHOP BATH & BODY",
    title: "Bath &",
    italic: "Body.",
    blurb: "Washes, scrubs, lotions, foot care and everyday bath rituals.",
    classes: ["body"],
  },
  "hair-care": {
    eyebrow: "SHOP HAIR CARE",
    title: "Hair Care &",
    italic: "Accessories.",
    blurb: "Bonnets, combs, oils and the little things that keep hair happy.",
    classes: ["hair"],
  },
  makeup: {
    eyebrow: "SHOP MAKEUP",
    title: "Makeup &",
    italic: "Lashes.",
    blurb: "Glosses, lashes, liners and finishing touches.",
    classes: ["makeup"],
  },
  candles: {
    eyebrow: "SHOP CANDLES",
    title: "Candles",
    italic: "Collection.",
    blurb: "Scented, soy and everyday candles. Light the mood, slow the evening.",
    classes: ["candles"],
  },
  "home-fragrance": {
    eyebrow: "SHOP HOME FRAGRANCE",
    title: "Home Fragrance",
    italic: "& Diffusers.",
    blurb: "Room sprays, diffusers, oils and incense for a home that smells like you.",
    classes: ["fragrance"],
  },
  "kitchen-dining": {
    eyebrow: "SHOP KITCHEN & DINING",
    title: "Kitchen &",
    italic: "Dining.",
    blurb: "Mugs, jugs, plates and lovely pieces for your table.",
    classes: ["kitchen"],
  },
  "home-decor": {
    eyebrow: "SHOP HOME & DECOR",
    title: "Home & Decor",
    italic: "Collection.",
    blurb: "Little details, lived in beautifully: mirrors, boxes, wall art and home essentials.",
    classes: ["home"],
  },
  "tea-coffee": {
    eyebrow: "SHOP TEA & COFFEE",
    title: "Tea, Coffee",
    italic: "& Treats.",
    blurb: "A warm cup for the slow moments.",
    classes: ["tea"],
  },
  books: {
    eyebrow: "SHOP BOOKS",
    title: "Books &",
    italic: "Journals.",
    blurb: "Books and journals for slow mornings and quiet evenings.",
    classes: ["books"],
  },
};

/** Page slug for each class (the inverse of GROUPS). */
const SLUG_BY_CLASS: Record<string, string> = Object.fromEntries(
  Object.entries(GROUPS).map(([slug, g]) => [g.classes[0], slug]),
);

const CLASS_BY_ID = new Map<number, string>(
  AVAILABLE_PRODUCTS.map((p) => [p.id, classKeyOf(p)]),
);

const CLASS_NAME: Record<string, string> = Object.fromEntries(
  SHOP_CLASSES.map((c) => [c.key, c.name]),
);

/**
 * The real product-line collections, each with only its own available products.
 * Used by the Featured Collections section on the home page.
 */
export function getShopCollections() {
  return SHOP_CLASSES.map((c) => ({
    key: c.key,
    slug: SLUG_BY_CLASS[c.key],
    name: c.name,
    blurb: c.blurb,
    items: AVAILABLE_PRODUCTS.filter((p) => CLASS_BY_ID.get(p.id) === c.key),
  })).filter((c) => c.items.length > 0 && c.slug);
}

/* -------------------------------------------------------------------------- */
/*  SEARCH (used by the header search box and the search results page)        */
/* -------------------------------------------------------------------------- */

/** Every available product whose name, category or class contains all the typed words. */
export function searchProducts(query: string): StoreProduct[] {
  const terms = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
  if (terms.length === 0) return [];

  const phrase = terms.join(" ");
  const scored: { product: StoreProduct; score: number; order: number }[] = [];

  AVAILABLE_PRODUCTS.forEach((product, order) => {
    const name = product.name.trim().toLowerCase();
    const category =
      product.category === "Self-care Basics" ? "" : product.category;
    const haystack = `${name} ${category} ${
      CLASS_NAME[CLASS_BY_ID.get(product.id) ?? "home"]
    }`.toLowerCase();

    if (!terms.every((term) => haystack.includes(term))) return;

    // Best matches first: name starts with it, name contains it, then the rest.
    const score = name.startsWith(phrase) ? 0 : name.includes(phrase) ? 1 : 2;
    scored.push({ product, score, order });
  });

  return scored
    .sort((a, b) => a.score - b.score || a.order - b.order)
    .map((item) => item.product);
}

/* -------------------------------------------------------------------------- */
/*  SHARED BITS                                                               */
/* -------------------------------------------------------------------------- */

type Sort = "featured" | "low" | "high" | "az";

// 6 rows x 4 per row (used by the single-category grid)
const INITIAL_VISIBLE = 24;

// Items shown per class before "See all" (2 rows of 4 on desktop)
const PER_CLASS_VISIBLE = 8;

const PRICE_BANDS: [string, number, number][] = [
  ["Any price", 0, Infinity],
  ["Under ₦10,000", 0, 10000],
  ["₦10,000 – ₦20,000", 10000, 20000],
  ["₦20,000 – ₦40,000", 20000, 40000],
  ["Over ₦40,000", 40000, Infinity],
];

const SELECT_CLASS =
  "min-h-12 border border-[#D8C8B7] bg-[#F7F2EA] px-4 text-xs text-[#5A4037] outline-none transition-colors focus:border-[#4B165C]";

const GRID_CLASS =
  "grid grid-cols-2 gap-x-3 gap-y-10 sm:gap-x-5 sm:gap-y-14 lg:grid-cols-4";

function sortList(list: StoreProduct[], sort: Sort) {
  if (sort === "low") return [...list].sort((a, b) => a.price - b.price);
  if (sort === "high") return [...list].sort((a, b) => b.price - a.price);
  if (sort === "az") return [...list].sort((a, b) => a.name.localeCompare(b.name));
  return list;
}

/* -------------------------------------------------------------------------- */
/*  FilterableGrid — flat grid, used by every collection page                 */
/* -------------------------------------------------------------------------- */

/** Searchable, filterable, sortable grid. Used by every collection page. */
export function FilterableGrid({
  fixedCategory,
  onAddToBag,
  saved,
  onToggleSaved,
  go,
}: CommerceProps & { fixedCategory?: string }) {
  const [q, setQ] = useState("");
  const [cat, setCat] = useState(fixedCategory ?? "All");
  const [sort, setSort] = useState<Sort>("featured");
  const [band, setBand] = useState(0);
  const [onlyNew, setOnlyNew] = useState(false);
  const [showAll, setShowAll] = useState(false);

  const results = useMemo(() => {
    const term = q.trim().toLowerCase();
    const [, lo, hi] = PRICE_BANDS[band];

    const list = AVAILABLE_PRODUCTS.filter((p) => {
      if (fixedCategory && p.category !== fixedCategory) return false;
      if (!fixedCategory && cat !== "All" && p.category !== cat) return false;

      if (
        term &&
        !`${p.name} ${p.category} ${p.tag ?? ""}`.toLowerCase().includes(term)
      ) {
        return false;
      }

      if (p.price < lo || p.price >= hi) return false;
      if (onlyNew && p.tag !== "NEW") return false;

      return true;
    });

    return sortList(list, sort);
  }, [q, cat, sort, band, onlyNew, fixedCategory]);

  // Go back to the first 24 whenever the filters change.
  useEffect(() => {
    setShowAll(false);
  }, [q, cat, sort, band, onlyNew, fixedCategory]);

  const displayed = showAll ? results : results.slice(0, INITIAL_VISIBLE);
  const hiddenCount = results.length - displayed.length;

  const hasFilters =
    q ||
    (!fixedCategory && cat !== "All") ||
    band !== 0 ||
    onlyNew ||
    sort !== "featured";

  function reset() {
    setQ("");
    setCat(fixedCategory ?? "All");
    setSort("featured");
    setBand(0);
    setOnlyNew(false);
    setShowAll(false);
  }

  return (
    <div>
      <div className="border-y border-[#E6D9CA] py-6">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center">
          <label className="relative flex-1">
            <span className="sr-only">Search products</span>

            <Search
              size={18}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-[#9A8061]"
            />

            <input
              type="search"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search skincare, candles, hair, fragrance…"
              className="min-h-12 w-full border border-[#D8C8B7] bg-[#F7F2EA] pl-11 pr-4 text-sm text-[#5A4037] outline-none transition-all placeholder:text-[#98877D] focus:border-[#4B165C] focus:ring-2 focus:ring-[#4B165C]/10"
            />
          </label>

          <div className="flex flex-wrap items-center gap-3">
            <SlidersHorizontal
              size={17}
              className="hidden text-[#9A8061] sm:block"
            />

            <select
              aria-label="Price"
              value={band}
              onChange={(e) => setBand(Number(e.target.value))}
              className={SELECT_CLASS}
            >
              {PRICE_BANDS.map(([label], i) => (
                <option key={label} value={i}>
                  {label}
                </option>
              ))}
            </select>

            <select
              aria-label="Sort"
              value={sort}
              onChange={(e) => setSort(e.target.value as Sort)}
              className={SELECT_CLASS}
            >
              <option value="featured">Featured</option>
              <option value="low">Price: low to high</option>
              <option value="high">Price: high to low</option>
              <option value="az">Name: A to Z</option>
            </select>

            <button
              type="button"
              aria-pressed={onlyNew}
              onClick={() => setOnlyNew((v) => !v)}
              className={`min-h-12 border px-5 text-[10px] font-semibold tracking-[0.14em] transition-all duration-300 ${
                onlyNew
                  ? "border-[#4B165C] bg-[#4B165C] text-[#F7F2EA]"
                  : "border-[#D8C8B7] text-[#6D594D] hover:border-[#4B165C] hover:text-[#4B165C]"
              }`}
            >
              NEW IN
            </button>
          </div>
        </div>

        {!fixedCategory && (
          <div className="mt-5 flex flex-wrap gap-2">
            {["All", ...COLLECTIONS.map((c) => c.name)].map((name) => (
              <button
                key={name}
                type="button"
                onClick={() => setCat(name)}
                aria-pressed={cat === name}
                className={`rounded-full border px-4 py-2.5 text-[10px] transition-all duration-300 sm:text-xs ${
                  cat === name
                    ? "border-[#4B165C] bg-[#4B165C] text-[#F7F2EA] shadow-md"
                    : "border-[#CDBBAA] bg-[#F7F2EA]/60 text-[#6D594D] hover:border-[#4B165C] hover:text-[#4B165C]"
                }`}
              >
                {name}
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="flex items-center justify-between py-5 text-xs text-[#89766A]">
        <p>
          Showing{" "}
          <span className="font-semibold text-[#4B165C]">
            {displayed.length}
          </span>{" "}
          of{" "}
          <span className="font-semibold text-[#4B165C]">
            {results.length}
          </span>{" "}
          lovely {results.length === 1 ? "find" : "finds"}
        </p>

        {hasFilters && (
          <button
            type="button"
            onClick={reset}
            className="flex items-center gap-1.5 text-[#4B165C] underline underline-offset-4"
          >
            <X size={13} />
            Clear filters
          </button>
        )}
      </div>

      {results.length === 0 ? (
        <div className="py-20 text-center">
          <p className="font-serif text-3xl italic text-[#4B165C]">
            Nothing quite like that, yet.
          </p>

          <p className="mt-3 text-sm text-[#89766A]">
            Try another word or clear your filters.
          </p>

          <button
            type="button"
            onClick={reset}
            className="mt-7 border border-[#4B165C] px-7 py-4 text-[10px] font-semibold tracking-[0.15em] text-[#4B165C] hover:bg-[#4B165C] hover:text-[#F7F2EA]"
          >
            CLEAR FILTERS
          </button>
        </div>
      ) : (
        <>
          <div className={GRID_CLASS}>
            {displayed.map((p, i) => (
              <Reveal key={p.id} delay={(i % 4) * 90}>
                <ProductCard
                  product={p}
                  variant="overlay"
                  onAddToBag={onAddToBag}
                  isSaved={saved.includes(p.id)}
                  onToggleSaved={onToggleSaved}
                  go={go}
                />
              </Reveal>
            ))}
          </div>

          {hiddenCount > 0 && (
            <div className="mt-14 flex justify-center">
              <button
                type="button"
                onClick={() => setShowAll(true)}
                className="group inline-flex items-center gap-4 border border-[#4B165C] px-9 py-4 text-[10px] font-semibold tracking-[0.16em] text-[#4B165C] transition-all duration-300 hover:bg-[#4B165C] hover:text-[#F7F2EA]"
              >
                SEE MORE ({hiddenCount})
                <ArrowUpRight
                  size={15}
                  className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  ClassifiedProductLine — the full product line, arranged in classes        */
/* -------------------------------------------------------------------------- */

function ClassifiedProductLine({
  onAddToBag,
  saved,
  onToggleSaved,
  go,
  classes,
}: CommerceProps & { classes?: string[] }) {
  const [q, setQ] = useState("");
  const [activeClass, setActiveClass] = useState("All");
  const [sort, setSort] = useState<Sort>("featured");
  const [band, setBand] = useState(0);
  const [onlyNew, setOnlyNew] = useState(false);
  const [expanded, setExpanded] = useState<string[]>([]);

  // Available items that match the search, price and "new in" filters.
  const filtered = useMemo(() => {
    const term = q.trim().toLowerCase();
    const [, lo, hi] = PRICE_BANDS[band];

    return AVAILABLE_PRODUCTS.filter((p) => {
      if (classes && !classes.includes(CLASS_BY_ID.get(p.id) ?? "home")) {
        return false;
      }

      if (
        term &&
        !`${p.name} ${p.category} ${p.tag ?? ""} ${
          CLASS_NAME[CLASS_BY_ID.get(p.id) ?? "home"]
        }`
          .toLowerCase()
          .includes(term)
      ) {
        return false;
      }

      if (p.price < lo || p.price >= hi) return false;
      if (onlyNew && p.tag !== "NEW") return false;

      return true;
    });
  }, [q, band, onlyNew, classes]);

  // One section per class, each sorted on its own.
  const sections = useMemo(
    () =>
      SHOP_CLASSES.map((c) => ({
        ...c,
        items: sortList(
          filtered.filter((p) => CLASS_BY_ID.get(p.id) === c.key),
          sort,
        ),
      })).filter((s) => s.items.length > 0),
    [filtered, sort],
  );

  const total = sections.reduce((sum, s) => sum + s.items.length, 0);

  // If the chosen class has no results any more, fall back to showing everything.
  const classIsEmpty =
    activeClass !== "All" && !sections.some((s) => s.key === activeClass);

  useEffect(() => {
    if (classIsEmpty) setActiveClass("All");
  }, [classIsEmpty]);

  const visibleSections =
    activeClass === "All"
      ? sections
      : sections.filter((s) => s.key === activeClass);

  const hasFilters =
    q !== "" ||
    activeClass !== "All" ||
    band !== 0 ||
    onlyNew ||
    sort !== "featured";

  function reset() {
    setQ("");
    setActiveClass("All");
    setSort("featured");
    setBand(0);
    setOnlyNew(false);
    setExpanded([]);
  }

  function toggleExpanded(key: string) {
    setExpanded((current) =>
      current.includes(key)
        ? current.filter((k) => k !== key)
        : [...current, key],
    );
  }

  const chipClass = (active: boolean) =>
    `shrink-0 rounded-full border px-4 py-2.5 text-[10px] transition-all duration-300 sm:text-xs ${
      active
        ? "border-[#4B165C] bg-[#4B165C] text-[#F7F2EA] shadow-md"
        : "border-[#CDBBAA] bg-[#F7F2EA]/80 text-[#6D594D] hover:border-[#4B165C] hover:text-[#4B165C]"
    }`;

  return (
    <div>
      {/* SEARCH + FILTERS */}
      <div className="border-t border-[#E6D9CA] py-6">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center">
          <label className="relative flex-1">
            <span className="sr-only">Search products</span>

            <Search
              size={18}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-[#9A8061]"
            />

            <input
              type="search"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search skincare, candles, hair, fragrance…"
              className="min-h-12 w-full border border-[#D8C8B7] bg-[#F7F2EA] pl-11 pr-4 text-sm text-[#5A4037] outline-none transition-all placeholder:text-[#98877D] focus:border-[#4B165C] focus:ring-2 focus:ring-[#4B165C]/10"
            />
          </label>

          <div className="flex flex-wrap items-center gap-3">
            <SlidersHorizontal
              size={17}
              className="hidden text-[#9A8061] sm:block"
            />

            <select
              aria-label="Price"
              value={band}
              onChange={(e) => setBand(Number(e.target.value))}
              className={SELECT_CLASS}
            >
              {PRICE_BANDS.map(([label], i) => (
                <option key={label} value={i}>
                  {label}
                </option>
              ))}
            </select>

            <select
              aria-label="Sort"
              value={sort}
              onChange={(e) => setSort(e.target.value as Sort)}
              className={SELECT_CLASS}
            >
              <option value="featured">Featured</option>
              <option value="low">Price: low to high</option>
              <option value="high">Price: high to low</option>
              <option value="az">Name: A to Z</option>
            </select>

            <button
              type="button"
              aria-pressed={onlyNew}
              onClick={() => setOnlyNew((v) => !v)}
              className={`min-h-12 border px-5 text-[10px] font-semibold tracking-[0.14em] transition-all duration-300 ${
                onlyNew
                  ? "border-[#4B165C] bg-[#4B165C] text-[#F7F2EA]"
                  : "border-[#D8C8B7] text-[#6D594D] hover:border-[#4B165C] hover:text-[#4B165C]"
              }`}
            >
              NEW IN
            </button>
          </div>
        </div>
      </div>

      {/* CLASS CHIPS (stay under the header while scrolling) */}
      {(!classes || classes.length > 1) && (
      <div className="sticky top-[76px] z-30 -mx-5 border-y border-[#E6D9CA] bg-[#EFE6DC]/95 px-5 py-3 backdrop-blur-md sm:top-[94px] sm:-mx-10 sm:px-10 lg:top-[108px]">
        <div
          className="flex gap-2 overflow-x-auto pb-1"
          style={{ scrollbarWidth: "none" }}
        >
          <button
            type="button"
            onClick={() => setActiveClass("All")}
            aria-pressed={activeClass === "All"}
            className={chipClass(activeClass === "All")}
          >
            All ({total})
          </button>

          {sections.map((s) => (
            <button
              key={s.key}
              type="button"
              onClick={() => setActiveClass(s.key)}
              aria-pressed={activeClass === s.key}
              className={chipClass(activeClass === s.key)}
            >
              {s.name} ({s.items.length})
            </button>
          ))}
        </div>
      </div>
      )}

      <div className="flex items-center justify-between py-5 text-xs text-[#89766A]">
        <p>
          <span className="font-semibold text-[#4B165C]">{total}</span> lovely{" "}
          {total === 1 ? "find" : "finds"} in{" "}
          <span className="font-semibold text-[#4B165C]">
            {visibleSections.length}
          </span>{" "}
          {visibleSections.length === 1 ? "collection" : "collections"}
        </p>

        {hasFilters && (
          <button
            type="button"
            onClick={reset}
            className="flex items-center gap-1.5 text-[#4B165C] underline underline-offset-4"
          >
            <X size={13} />
            Clear filters
          </button>
        )}
      </div>

      {/* SECTIONS */}
      {total === 0 ? (
        <div className="py-20 text-center">
          <p className="font-serif text-3xl italic text-[#4B165C]">
            Nothing quite like that, yet.
          </p>

          <p className="mt-3 text-sm text-[#89766A]">
            Try another word or clear your filters.
          </p>

          <button
            type="button"
            onClick={reset}
            className="mt-7 border border-[#4B165C] px-7 py-4 text-[10px] font-semibold tracking-[0.15em] text-[#4B165C] hover:bg-[#4B165C] hover:text-[#F7F2EA]"
          >
            CLEAR FILTERS
          </button>
        </div>
      ) : (
        <div className="space-y-20 sm:space-y-28">
          {visibleSections.map((section, sectionIndex) => {
            // Category pages and a single chosen class always show everything.
            const showEverything =
              Boolean(classes) ||
              activeClass !== "All" ||
              expanded.includes(section.key);

            const shown = showEverything
              ? section.items
              : section.items.slice(0, PER_CLASS_VISIBLE);

            const hidden = section.items.length - shown.length;

            return (
              <section
                key={section.key}
                id={`class-${section.key}`}
                aria-labelledby={`class-title-${section.key}`}
                className="scroll-mt-52"
              >
                <Reveal direction="none">
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                    <div className="max-w-2xl">
                      <p className="text-[9px] font-medium tracking-[0.24em] text-[#7D8768] sm:text-[10px]">
                        {String(sectionIndex + 1).padStart(2, "0")} —{" "}
                        {section.items.length}{" "}
                        {section.items.length === 1 ? "PIECE" : "PIECES"}
                      </p>

                      <h2
                        id={`class-title-${section.key}`}
                        className="mt-3 font-serif text-3xl leading-[1.1] tracking-[-0.04em] text-[#4B165C] sm:text-4xl"
                      >
                        {section.name}
                      </h2>

                      <p className="mt-3 text-sm leading-7 text-[#7A685E]">
                        {section.blurb}
                      </p>
                    </div>

                    {!classes &&
                      activeClass === "All" &&
                      section.items.length > PER_CLASS_VISIBLE && (
                        <button
                          type="button"
                          onClick={() => toggleExpanded(section.key)}
                          className="group inline-flex items-center gap-3 self-start border-b border-[#B99A62] pb-2 text-[10px] font-semibold tracking-[0.17em] text-[#4B165C] transition-colors hover:text-[#7D8768] sm:self-auto"
                        >
                          {showEverything
                            ? "SHOW LESS"
                            : `SEE ALL ${section.items.length}`}
                          <ArrowUpRight
                            size={15}
                            className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                          />
                        </button>
                      )}
                  </div>
                </Reveal>

                <div className="mb-8 mt-6 h-px w-full bg-gradient-to-r from-[#B99A62]/70 via-[#D8C8B7] to-transparent sm:mb-10" />

                <div className={GRID_CLASS}>
                  {shown.map((p, i) => (
                    <Reveal key={p.id} delay={(i % 4) * 90}>
                      <ProductCard
                        product={p}
                        variant="overlay"
                        onAddToBag={onAddToBag}
                        isSaved={saved.includes(p.id)}
                        onToggleSaved={onToggleSaved}
                        go={go}
                      />
                    </Reveal>
                  ))}
                </div>

                {hidden > 0 && (
                  <div className="mt-12 flex justify-center">
                    <button
                      type="button"
                      onClick={() => toggleExpanded(section.key)}
                      className="group inline-flex items-center gap-4 border border-[#4B165C] px-9 py-4 text-[10px] font-semibold tracking-[0.16em] text-[#4B165C] transition-all duration-300 hover:bg-[#4B165C] hover:text-[#F7F2EA]"
                    >
                      SEE ALL {section.name.toUpperCase()} ({hidden} MORE)
                      <ArrowUpRight
                        size={15}
                        className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      />
                    </button>
                  </div>
                )}
              </section>
            );
          })}
        </div>
      )}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  SEARCH RESULTS PAGE  (/search?q=...)                                      */
/* -------------------------------------------------------------------------- */

export function SearchResultsPage({
  query,
  onAddToBag,
  saved,
  onToggleSaved,
  go,
}: CommerceProps & { query: string }) {
  const [sort, setSort] = useState<Sort>("featured");
  const [band, setBand] = useState(0);
  const [activeClass, setActiveClass] = useState("All");

  const matches = useMemo(() => searchProducts(query), [query]);

  // Price filter first, so the class counts always match what will be shown.
  const inBand = useMemo(() => {
    const [, lo, hi] = PRICE_BANDS[band];
    return matches.filter((p) => p.price >= lo && p.price < hi);
  }, [matches, band]);

  const classCounts = SHOP_CLASSES.map((c) => ({
    ...c,
    count: inBand.filter((p) => CLASS_BY_ID.get(p.id) === c.key).length,
  })).filter((c) => c.count > 0);

  const effectiveClass = classCounts.some((c) => c.key === activeClass)
    ? activeClass
    : "All";

  const results = useMemo(() => {
    const list =
      effectiveClass === "All"
        ? inBand
        : inBand.filter((p) => CLASS_BY_ID.get(p.id) === effectiveClass);

    // "Featured" keeps the best-match order from the search.
    return sortList(list, sort);
  }, [inBand, effectiveClass, sort]);

  const trimmed = query.trim();

  const chipClass = (active: boolean) =>
    `shrink-0 rounded-full border px-4 py-2.5 text-[10px] transition-all duration-300 sm:text-xs ${
      active
        ? "border-[#4B165C] bg-[#4B165C] text-[#F7F2EA] shadow-md"
        : "border-[#CDBBAA] bg-[#F7F2EA]/80 text-[#6D594D] hover:border-[#4B165C] hover:text-[#4B165C]"
    }`;

  const suggestions: [string, string][] = [
    ["Skincare", "/product-line/skincare"],
    ["Home & Decor", "/product-line/home-decor"],
    ["Books", "/product-line/books"],
    ["Full product line", "/product-line"],
  ];

  return (
    <section className="relative min-h-[70vh] overflow-x-clip bg-[#EFE6DC] px-5 pb-24 pt-36 sm:px-10 sm:pt-44 lg:pb-32">
      <div className="relative mx-auto max-w-[1500px]">
        <button
          type="button"
          onClick={() => go("/product-line")}
          className="group mb-10 inline-flex items-center gap-3 text-[10px] font-semibold tracking-[0.16em] text-[#4B165C] transition-colors duration-300 hover:text-[#9A8061]"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[#B99A62]/50 transition-all duration-300 group-hover:border-[#4B165C] group-hover:bg-[#4B165C] group-hover:text-[#F7F2EA]">
            <ArrowLeft size={15} />
          </span>
          BACK TO PRODUCT LINE
        </button>

        <Eyebrow>SEARCH RESULTS</Eyebrow>

        <h1 className="mt-6 font-serif text-4xl leading-[1.1] tracking-[-0.04em] text-[#4B165C] sm:text-5xl lg:text-6xl">
          {trimmed ? (
            <>
              Results for{" "}
              <em className="break-words text-[#9A8061]">“{trimmed}”</em>
            </>
          ) : (
            <>
              Search <em className="text-[#9A8061]">the store.</em>
            </>
          )}
        </h1>

        {trimmed && (
          <p className="mt-5 text-sm text-[#7A685E]">
            <span className="font-semibold text-[#4B165C]">{matches.length}</span>{" "}
            {matches.length === 1 ? "product" : "products"} found
          </p>
        )}

        {matches.length > 0 && (
          <>
            <div className="mt-10 border-t border-[#E6D9CA] py-6">
              <div className="flex flex-wrap items-center gap-3">
                <SlidersHorizontal
                  size={17}
                  className="hidden text-[#9A8061] sm:block"
                />

                <select
                  aria-label="Price"
                  value={band}
                  onChange={(e) => setBand(Number(e.target.value))}
                  className={SELECT_CLASS}
                >
                  {PRICE_BANDS.map(([label], i) => (
                    <option key={label} value={i}>
                      {label}
                    </option>
                  ))}
                </select>

                <select
                  aria-label="Sort"
                  value={sort}
                  onChange={(e) => setSort(e.target.value as Sort)}
                  className={SELECT_CLASS}
                >
                  <option value="featured">Best match</option>
                  <option value="low">Price: low to high</option>
                  <option value="high">Price: high to low</option>
                  <option value="az">Name: A to Z</option>
                </select>
              </div>

              {classCounts.length > 1 && (
                <div className="mt-5 flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => setActiveClass("All")}
                    aria-pressed={effectiveClass === "All"}
                    className={chipClass(effectiveClass === "All")}
                  >
                    All ({inBand.length})
                  </button>

                  {classCounts.map((c) => (
                    <button
                      key={c.key}
                      type="button"
                      onClick={() => setActiveClass(c.key)}
                      aria-pressed={effectiveClass === c.key}
                      className={chipClass(effectiveClass === c.key)}
                    >
                      {c.name} ({c.count})
                    </button>
                  ))}
                </div>
              )}
            </div>

            {results.length === 0 ? (
              <div className="py-16 text-center">
                <p className="font-serif text-2xl italic text-[#4B165C]">
                  Nothing in that price range.
                </p>
                <button
                  type="button"
                  onClick={() => setBand(0)}
                  className="mt-6 border border-[#4B165C] px-7 py-4 text-[10px] font-semibold tracking-[0.15em] text-[#4B165C] hover:bg-[#4B165C] hover:text-[#F7F2EA]"
                >
                  ANY PRICE
                </button>
              </div>
            ) : (
              <div className={`mt-4 ${GRID_CLASS}`}>
                {results.map((p, i) => (
                  <Reveal key={p.id} delay={(i % 4) * 90}>
                    <ProductCard
                      product={p}
                      variant="overlay"
                      onAddToBag={onAddToBag}
                      isSaved={saved.includes(p.id)}
                      onToggleSaved={onToggleSaved}
                      go={go}
                    />
                  </Reveal>
                ))}
              </div>
            )}
          </>
        )}

        {matches.length === 0 && (
          <div className="mt-14 max-w-xl">
            <p className="font-serif text-3xl italic text-[#4B165C]">
              {trimmed ? "We couldn't find a match." : "What are you looking for?"}
            </p>

            <p className="mt-4 text-sm leading-7 text-[#7A685E]">
              {trimmed
                ? "Check the spelling, try a shorter word, or browse one of our collections instead."
                : "Type a product, brand or category in the search box above, or browse a collection."}
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              {suggestions.map(([label, path]) => (
                <button
                  key={path}
                  type="button"
                  onClick={() => go(path)}
                  className="inline-flex items-center gap-3 border border-[#4B165C] px-6 py-3.5 text-[10px] font-semibold tracking-[0.15em] text-[#4B165C] transition-all duration-300 hover:bg-[#4B165C] hover:text-[#F7F2EA]"
                >
                  {label.toUpperCase()}
                  <ArrowUpRight size={14} />
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/*  PAGE                                                                      */
/* -------------------------------------------------------------------------- */

export default function ProductLinePage({
  group,
  ...props
}: CommerceProps & { group?: string }) {
  const info = group ? GROUPS[group] : undefined;

  return (
    <section className="relative overflow-x-clip bg-[#EFE6DC] px-5 pb-24 pt-36 sm:px-10 sm:pt-44 lg:pb-32">
      <div className="pointer-events-none absolute -right-40 top-24 h-96 w-96 rounded-full border border-[#B99A62]/20" />

      <div className="relative mx-auto max-w-[1500px]">
        {/* Back to Home */}
        <button
          type="button"
          onClick={() => props.go("/")}
          className="group mb-10 inline-flex items-center gap-3 text-[10px] font-semibold tracking-[0.16em] text-[#4B165C] transition-colors duration-300 hover:text-[#9A8061]"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[#B99A62]/50 transition-all duration-300 group-hover:border-[#4B165C] group-hover:bg-[#4B165C] group-hover:text-[#F7F2EA]">
            <ArrowLeft size={15} />
          </span>

          BACK TO HOME
        </button>

        <Eyebrow>{info ? info.eyebrow : "THE FULL EDIT"}</Eyebrow>

        <h1 className="mt-6 font-serif text-5xl leading-[1.05] tracking-[-0.045em] text-[#4B165C] sm:text-6xl lg:text-7xl">
          {info ? info.title : "The Soft Edit"}
          <br />
          <em className="text-[#9A8061]">
            {info ? info.italic : "Product Line."}
          </em>
        </h1>

        <p className="mt-6 max-w-xl text-sm leading-8 text-[#7A685E] sm:text-base">
          {info
            ? info.blurb
            : "Everything that is available right now, arranged by collection. Hover for the details, tap the heart to save your favourites."}
        </p>

        <div className="mt-12">
          <ClassifiedProductLine {...props} classes={info?.classes} />
        </div>

        <div className="mt-20 flex flex-wrap items-center justify-center gap-4 text-center">
          <span className="h-px w-10 bg-[#B99A62]/70" />

          <p className="font-serif text-lg italic text-[#7D8768]">
            Live beautifully.
          </p>

          <span className="h-px w-10 bg-[#B99A62]/70" />
        </div>

        <div className="mt-6 text-center">
          <button
            type="button"
            onClick={() =>
              props.go(info ? "/product-line" : "/collection/" + slugify("Pots"))
            }
            className="inline-flex items-center gap-3 text-[10px] font-semibold tracking-[0.16em] text-[#4B165C]"
          >
            {info ? "VIEW THE FULL PRODUCT LINE" : "BROWSE BY COLLECTION"}
            <ArrowUpRight size={15} />
          </button>
        </div>
      </div>
    </section>
  );
}
