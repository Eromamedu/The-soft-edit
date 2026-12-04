// // // // import { useEffect, useRef, useState } from "react";
// // // // import { MapPin } from "lucide-react";
// // // // import { PLACES_ENABLED, PlacesSession, type PickedPlace, type PlaceSuggestion } from "../lib/places";

// // // // type Props = {
// // // //   value: string;
// // // //   onChange: (text: string) => void; // user typed: any saved map pin is now out of date
// // // //   onPick: (place: PickedPlace) => void;
// // // //   className: string;
// // // //   wrapperClassName?: string;
// // // //   placeholder?: string;
// // // // };

// // // // export default function AddressAutocomplete({ value, onChange, onPick, className, wrapperClassName, placeholder }: Props) {
// // // //   const [items, setItems] = useState<PlaceSuggestion[]>([]);
// // // //   const [open, setOpen] = useState(false);
// // // //   const typed = useRef(false); // only search when the customer typed, not after we fill the box
// // // //   const session = useRef(new PlacesSession());

// // // //   useEffect(() => {
// // // //     if (!PLACES_ENABLED || !typed.current || value.trim().length < 3) {
// // // //       setItems([]);
// // // //       return;
// // // //     }
// // // //     let cancelled = false;
// // // //     const t = window.setTimeout(async () => {
// // // //       try {
// // // //         const s = await session.current.suggest(value.trim());
// // // //         if (!cancelled) {
// // // //           setItems(s);
// // // //           setOpen(s.length > 0);
// // // //         }
// // // //       } catch {
// // // //         if (!cancelled) setItems([]); // quietly fall back to typing the address by hand
// // // //       }
// // // //     }, 250);
// // // //     return () => {
// // // //       cancelled = true;
// // // //       window.clearTimeout(t);
// // // //     };
// // // //   }, [value]);

// // // //   async function choose(s: PlaceSuggestion) {
// // // //     setOpen(false);
// // // //     typed.current = false;
// // // //     try {
// // // //       onPick(await session.current.pick(s));
// // // //     } catch {
// // // //       /* keep what they typed */
// // // //     }
// // // //   }

// // // //   return (
// // // //     <div className={`relative ${wrapperClassName ?? ""}`}>
// // // //       <input
// // // //         className={className}
// // // //         placeholder={placeholder ?? "Delivery address"}
// // // //         autoComplete="off"
// // // //         value={value}
// // // //         onChange={(e) => {
// // // //           typed.current = true;
// // // //           onChange(e.target.value);
// // // //         }}
// // // //         onFocus={() => items.length > 0 && setOpen(true)}
// // // //         onBlur={() => window.setTimeout(() => setOpen(false), 150)}
// // // //       />
// // // //       {open && items.length > 0 && (
// // // //         <ul className="absolute z-30 mt-1 w-full border border-[#D8C8B7] bg-white shadow-[0_12px_30px_rgba(75,22,92,0.12)]">
// // // //           {items.map((s) => (
// // // //             <li key={s.id}>
// // // //               <button
// // // //                 type="button"
// // // //                 onMouseDown={(e) => {
// // // //                   e.preventDefault();
// // // //                   void choose(s);
// // // //                 }}
// // // //                 className="flex w-full items-start gap-3 px-4 py-3 text-left hover:bg-[#F7F2EA]"
// // // //               >
// // // //                 <MapPin size={15} className="mt-0.5 shrink-0 text-[#4B165C]" />
// // // //                 <span>
// // // //                   <span className="block text-sm text-[#4B165C]">{s.main}</span>
// // // //                   <span className="block text-xs text-[#89766A]">{s.secondary}</span>
// // // //                 </span>
// // // //               </button>
// // // //             </li>
// // // //           ))}
// // // //           <li className="px-4 py-1.5 text-right text-[10px] text-[#98877D]">Powered by Google</li>
// // // //         </ul>
// // // //       )}
// // // //     </div>
// // // //   );
// // // // }
// // // import { useEffect, useRef, useState } from "react";
// // // import { MapPin } from "lucide-react";
// // // import { PLACES_ENABLED, PlacesSession, type PickedPlace, type PlaceSuggestion } from "../lib/places";

// // // type Props = {
// // //   value: string;
// // //   onChange: (text: string) => void; // user typed: any saved map pin is now out of date
// // //   onPick: (place: PickedPlace) => void;
// // //   className: string;
// // //   wrapperClassName?: string;
// // //   placeholder?: string;
// // // };

// // // export default function AddressAutocomplete({ value, onChange, onPick, className, wrapperClassName, placeholder }: Props) {
// // //   const [items, setItems] = useState<PlaceSuggestion[]>([]);
// // //   const [open, setOpen] = useState(false);
// // //   const typed = useRef(false); // only search when the customer typed, not after we fill the box
// // //   const session = useRef(new PlacesSession());

// // //   useEffect(() => {
// // //     if (!PLACES_ENABLED || !typed.current || value.trim().length < 3) {
// // //       setItems([]);
// // //       return;
// // //     }
// // //     let cancelled = false;
// // //     const t = window.setTimeout(async () => {
// // //       try {
// // //         const s = await session.current.suggest(value.trim());
// // //         if (!cancelled) {
// // //           setItems(s);
// // //           setOpen(s.length > 0);
// // //         }
// // //       } catch {
// // //         if (!cancelled) setItems([]); // quietly fall back to typing the address by hand
// // //       }
// // //     }, 250);
// // //     return () => {
// // //       cancelled = true;
// // //       window.clearTimeout(t);
// // //     };
// // //   }, [value]);

// // //   async function choose(s: PlaceSuggestion) {
// // //     setOpen(false);
// // //     typed.current = false;
// // //     try {
// // //       onPick(await session.current.pick(s));
// // //     } catch {
// // //       /* keep what they typed */
// // //     }
// // //   }

// // //   return (
// // //     <div className={`relative ${wrapperClassName ?? ""}`}>
// // //       <input
// // //         className={className}
// // //         placeholder={placeholder ?? "Delivery address"}
// // //         autoComplete="off"
// // //         value={value}
// // //         onChange={(e) => {
// // //           typed.current = true;
// // //           onChange(e.target.value);
// // //         }}
// // //         onFocus={() => items.length > 0 && setOpen(true)}
// // //         onBlur={() => window.setTimeout(() => setOpen(false), 150)}
// // //       />
// // //       {open && items.length > 0 && (
// // //         <ul className="absolute z-30 mt-1 w-full border border-[#D8C8B7] bg-white shadow-[0_12px_30px_rgba(75,22,92,0.12)]">
// // //           {items.map((s) => (
// // //             <li key={s.id}>
// // //               <button
// // //                 type="button"
// // //                 onMouseDown={(e) => {
// // //                   e.preventDefault();
// // //                   void choose(s);
// // //                 }}
// // //                 className="flex w-full items-start gap-3 px-4 py-3 text-left hover:bg-[#F7F2EA]"
// // //               >
// // //                 <MapPin size={15} className="mt-0.5 shrink-0 text-[#4B165C]" />
// // //                 <span>
// // //                   <span className="block text-sm text-[#4B165C]">{s.main}</span>
// // //                   <span className="block text-xs text-[#89766A]">{s.secondary}</span>
// // //                 </span>
// // //               </button>
// // //             </li>
// // //           ))}
// // //           <li className="px-4 py-1.5 text-right text-[10px] text-[#98877D]">Powered by Google</li>
// // //         </ul>
// // //       )}
// // //     </div>
// // //   );
// // // }
// // import { useEffect, useRef, useState } from "react";
// // import { MapPin } from "lucide-react";
// // import { PLACES_ENABLED, PlacesSession, type PickedPlace, type PlaceSuggestion } from "../lib/places";

// // type Props = {
// //   value: string;
// //   onChange: (text: string) => void; // user typed: any saved map pin is now out of date
// //   onPick: (place: PickedPlace) => void;
// //   className: string;
// //   wrapperClassName?: string;
// //   placeholder?: string;
// // };

// // export default function AddressAutocomplete({ value, onChange, onPick, className, wrapperClassName, placeholder }: Props) {
// //   const [items, setItems] = useState<PlaceSuggestion[]>([]);
// //   const [open, setOpen] = useState(false);
// //   const typed = useRef(false); // only search when the customer typed, not after we fill the box
// //   const session = useRef(new PlacesSession());

// //   useEffect(() => {
// //     if (!PLACES_ENABLED || !typed.current || value.trim().length < 3) {
// //       setItems([]);
// //       return;
// //     }
// //     let cancelled = false;
// //     const t = window.setTimeout(async () => {
// //       try {
// //         const s = await session.current.suggest(value.trim());
// //         if (!cancelled) {
// //           setItems(s);
// //           setOpen(s.length > 0);
// //         }
// //       } catch {
// //         if (!cancelled) setItems([]); // quietly fall back to typing the address by hand
// //       }
// //     }, 250);
// //     return () => {
// //       cancelled = true;
// //       window.clearTimeout(t);
// //     };
// //   }, [value]);

// //   async function choose(s: PlaceSuggestion) {
// //     setOpen(false);
// //     typed.current = false;
// //     try {
// //       onPick(await session.current.pick(s));
// //     } catch {
// //       /* keep what they typed */
// //     }
// //   }

// //   return (
// //     <div className={`relative ${wrapperClassName ?? ""}`}>
// //       <input
// //         className={className}
// //         placeholder={placeholder ?? "Delivery address"}
// //         autoComplete="off"
// //         value={value}
// //         onChange={(e) => {
// //           typed.current = true;
// //           onChange(e.target.value);
// //         }}
// //         onFocus={() => items.length > 0 && setOpen(true)}
// //         onBlur={() => window.setTimeout(() => setOpen(false), 150)}
// //       />
// //       {open && items.length > 0 && (
// //         <ul className="absolute z-30 mt-1 w-full border border-[#D8C8B7] bg-white shadow-[0_12px_30px_rgba(75,22,92,0.12)]">
// //           {items.map((s) => (
// //             <li key={s.id}>
// //               <button
// //                 type="button"
// //                 onMouseDown={(e) => {
// //                   e.preventDefault();
// //                   void choose(s);
// //                 }}
// //                 className="flex w-full items-start gap-3 px-4 py-3 text-left hover:bg-[#F7F2EA]"
// //               >
// //                 <MapPin size={15} className="mt-0.5 shrink-0 text-[#4B165C]" />
// //                 <span>
// //                   <span className="block text-sm text-[#4B165C]">{s.main}</span>
// //                   <span className="block text-xs text-[#89766A]">{s.secondary}</span>
// //                 </span>
// //               </button>
// //             </li>
// //           ))}
// //           <li className="px-4 py-1.5 text-right text-[10px] text-[#98877D]">Powered by Google</li>
// //         </ul>
// //       )}
// //     </div>
// //   );
// // }
// import { useEffect, useRef, useState } from "react";
// import { MapPin } from "lucide-react";
// import {
//   IS_DEV,
//   PLACES_ENABLED,
//   PlacesSession,
//   getPlacesProblem,
//   type PickedPlace,
//   type PlaceSuggestion,
// } from "../lib/places";

// type Props = {
//   value: string;
//   onChange: (text: string) => void; // user typed: any saved map pin is now out of date
//   onPick: (place: PickedPlace) => void;
//   className: string;
//   wrapperClassName?: string;
//   placeholder?: string;
// };

// export default function AddressAutocomplete({ value, onChange, onPick, className, wrapperClassName, placeholder }: Props) {
//   const [items, setItems] = useState<PlaceSuggestion[]>([]);
//   const [open, setOpen] = useState(false);
//   const [hint, setHint] = useState("");
//   const typed = useRef(false); // only search when the customer typed, not after we fill the box
//   const session = useRef(new PlacesSession());

//   useEffect(() => {
//     if (!PLACES_ENABLED || !typed.current || value.trim().length < 3) {
//       setItems([]);
//       return;
//     }
//     let cancelled = false;
//     const t = window.setTimeout(async () => {
//       try {
//         const s = await session.current.suggest(value.trim());
//         if (!cancelled) {
//           setItems(s);
//           setOpen(s.length > 0);
//           setHint("");
//         }
//       } catch (e) {
//         console.error("[Address suggestions]", e);
//         if (!cancelled) {
//           setItems([]); // customers can still type the address by hand
//           setHint(getPlacesProblem() || (e instanceof Error ? e.message : "Suggestions failed."));
//         }
//       }
//     }, 250);
//     return () => {
//       cancelled = true;
//       window.clearTimeout(t);
//     };
//   }, [value]);

//   async function choose(s: PlaceSuggestion) {
//     setOpen(false);
//     typed.current = false;
//     try {
//       onPick(await session.current.pick(s));
//     } catch {
//       /* keep what they typed */
//     }
//   }

//   return (
//     <div className={`relative ${wrapperClassName ?? ""}`}>
//       <input
//         className={className}
//         placeholder={placeholder ?? "Delivery address"}
//         autoComplete="off"
//         value={value}
//         onChange={(e) => {
//           typed.current = true;
//           onChange(e.target.value);
//         }}
//         onFocus={() => items.length > 0 && setOpen(true)}
//         onBlur={() => window.setTimeout(() => setOpen(false), 150)}
//       />
//       {IS_DEV && !PLACES_ENABLED && (
//         <p className="mt-1 text-[11px] text-[#8A3434]">
//           Developer note: VITE_GOOGLE_MAPS_API_KEY is missing, so address suggestions are off. Add it to .env and restart npm run dev.
//         </p>
//       )}
//       {IS_DEV && hint && <p className="mt-1 text-[11px] leading-4 text-[#8A3434]">Developer note: {hint}</p>}
//       {open && items.length > 0 && (
//         <ul className="absolute z-30 mt-1 w-full border border-[#D8C8B7] bg-white shadow-[0_12px_30px_rgba(75,22,92,0.12)]">
//           {items.map((s) => (
//             <li key={s.id}>
//               <button
//                 type="button"
//                 onMouseDown={(e) => {
//                   e.preventDefault();
//                   void choose(s);
//                 }}
//                 className="flex w-full items-start gap-3 px-4 py-3 text-left hover:bg-[#F7F2EA]"
//               >
//                 <MapPin size={15} className="mt-0.5 shrink-0 text-[#4B165C]" />
//                 <span>
//                   <span className="block text-sm text-[#4B165C]">{s.main}</span>
//                   <span className="block text-xs text-[#89766A]">{s.secondary}</span>
//                 </span>
//               </button>
//             </li>
//           ))}
//           <li className="px-4 py-1.5 text-right text-[10px] text-[#98877D]">Powered by Google</li>
//         </ul>
//       )}
//     </div>
//   );
// }

import { useEffect, useRef, useState } from "react";
import { MapPin } from "lucide-react";
import {
  IS_DEV,
  PLACES_ENABLED,
  PlacesSession,
  USING_GOOGLE,
  getPlacesProblem,
  type PickedPlace,
  type PlaceSuggestion,
} from "../lib/places";

type Props = {
  value: string;
  onChange: (text: string) => void; // user typed: any saved map pin is now out of date
  onPick: (place: PickedPlace) => void;
  className: string;
  wrapperClassName?: string;
  placeholder?: string;
};

export default function AddressAutocomplete({ value, onChange, onPick, className, wrapperClassName, placeholder }: Props) {
  const [items, setItems] = useState<PlaceSuggestion[]>([]);
  const [open, setOpen] = useState(false);
  const [hint, setHint] = useState("");
  const typed = useRef(false); // only search when the customer typed, not after we fill the box
  const session = useRef(new PlacesSession());

  useEffect(() => {
    if (!PLACES_ENABLED || !typed.current || value.trim().length < 3) {
      setItems([]);
      return;
    }
    let cancelled = false;
    const t = window.setTimeout(async () => {
      try {
        const s = await session.current.suggest(value.trim());
        if (!cancelled) {
          setItems(s);
          setOpen(s.length > 0);
          setHint("");
        }
      } catch (e) {
        console.error("[Address suggestions]", e);
        if (!cancelled) {
          setItems([]); // customers can still type the address by hand
          setHint(getPlacesProblem() || (e instanceof Error ? e.message : "Suggestions failed."));
        }
      }
    }, 350);
    return () => {
      cancelled = true;
      window.clearTimeout(t);
    };
  }, [value]);

  async function choose(s: PlaceSuggestion) {
    setOpen(false);
    typed.current = false;
    try {
      onPick(await session.current.pick(s));
    } catch {
      /* keep what they typed */
    }
  }

  return (
    <div className={`relative ${wrapperClassName ?? ""}`}>
      <input
        className={className}
        placeholder={placeholder ?? "Delivery address"}
        autoComplete="off"
        value={value}
        onChange={(e) => {
          typed.current = true;
          onChange(e.target.value);
        }}
        onFocus={() => items.length > 0 && setOpen(true)}
        onBlur={() => window.setTimeout(() => setOpen(false), 150)}
      />
      {IS_DEV && hint && <p className="mt-1 text-[11px] leading-4 text-[#8A3434]">Developer note: {hint}</p>}
      {open && items.length > 0 && (
        <ul className="absolute z-30 mt-1 w-full border border-[#D8C8B7] bg-white shadow-[0_12px_30px_rgba(75,22,92,0.12)]">
          {items.map((s) => (
            <li key={s.id}>
              <button
                type="button"
                onMouseDown={(e) => {
                  e.preventDefault();
                  void choose(s);
                }}
                className="flex w-full items-start gap-3 px-4 py-3 text-left hover:bg-[#F7F2EA]"
              >
                <MapPin size={15} className="mt-0.5 shrink-0 text-[#4B165C]" />
                <span>
                  <span className="block text-sm text-[#4B165C]">{s.main}</span>
                  <span className="block text-xs text-[#89766A]">{s.secondary}</span>
                </span>
              </button>
            </li>
          ))}
          <li className="px-4 py-1.5 text-right text-[10px] text-[#98877D]">
            {items[0]?.provider === "google" || (USING_GOOGLE && items[0]?.provider !== "osm") ? "Powered by Google" : "© OpenStreetMap contributors"}
          </li>
        </ul>
      )}
    </div>
  );
}