// // // // // Google address lookup (Places API "New") used by checkout.
// // // // // Needs VITE_GOOGLE_MAPS_API_KEY in .env. Without it, checkout falls back to a plain address box.

// // // // const KEY: string =
// // // //   (import.meta as unknown as { env: Record<string, string | undefined> }).env.VITE_GOOGLE_MAPS_API_KEY ?? "";

// // // // export const PLACES_ENABLED = !!KEY;

// // // // export type PlaceSuggestion = {
// // // //   id: string;
// // // //   main: string;
// // // //   secondary: string;
// // // //   // eslint-disable-next-line @typescript-eslint/no-explicit-any
// // // //   raw: any;
// // // // };

// // // // export type PickedPlace = {
// // // //   address: string;
// // // //   city: string;
// // // //   state: string; // normalised to match the STATES list where possible
// // // //   lat: number;
// // // //   lng: number;
// // // // };

// // // // /* eslint-disable @typescript-eslint/no-explicit-any */
// // // // let loader: Promise<any> | null = null;

// // // // function loadMaps(): Promise<any> {
// // // //   if (!KEY) return Promise.reject(new Error("Google Maps key missing"));
// // // //   const w = window as any;
// // // //   if (w.google?.maps?.importLibrary) return Promise.resolve(w.google);
// // // //   if (!loader) {
// // // //     loader = new Promise((resolve, reject) => {
// // // //       const s = document.createElement("script");
// // // //       s.src = `https://maps.googleapis.com/maps/api/js?key=${encodeURIComponent(KEY)}&v=weekly&loading=async`;
// // // //       s.async = true;
// // // //       s.onload = () => resolve((window as any).google);
// // // //       s.onerror = () => {
// // // //         loader = null;
// // // //         reject(new Error("Could not load Google Maps."));
// // // //       };
// // // //       document.head.appendChild(s);
// // // //     });
// // // //   }
// // // //   return loader;
// // // // }

// // // // export function normaliseState(raw: string) {
// // // //   const s = raw.replace(/\s+State$/i, "").trim();
// // // //   if (/federal capital territory|abuja/i.test(s)) return "FCT Abuja";
// // // //   return s;
// // // // }

// // // // /** One typing session: suggestions are billed together with the final place pick. */
// // // // export class PlacesSession {
// // // //   private token: any = null;

// // // //   async suggest(input: string): Promise<PlaceSuggestion[]> {
// // // //     const g = await loadMaps();
// // // //     const { AutocompleteSuggestion, AutocompleteSessionToken } = await g.maps.importLibrary("places");
// // // //     if (!this.token) this.token = new AutocompleteSessionToken();
// // // //     const { suggestions } = await AutocompleteSuggestion.fetchAutocompleteSuggestions({
// // // //       input,
// // // //       sessionToken: this.token,
// // // //       includedRegionCodes: ["ng"],
// // // //     });
// // // //     return (suggestions as any[])
// // // //       .filter((s) => s.placePrediction)
// // // //       .slice(0, 5)
// // // //       .map((s) => {
// // // //         const p = s.placePrediction;
// // // //         return {
// // // //           id: p.placeId as string,
// // // //           main: (p.mainText?.text ?? p.text?.text ?? "") as string,
// // // //           secondary: (p.secondaryText?.text ?? "") as string,
// // // //           raw: p,
// // // //         };
// // // //       });
// // // //   }

// // // //   async pick(s: PlaceSuggestion): Promise<PickedPlace> {
// // // //     const place = s.raw.toPlace();
// // // //     await place.fetchFields({ fields: ["formattedAddress", "location", "addressComponents"] });
// // // //     this.token = null; // the session ends when a place is chosen

// // // //     const comps: any[] = place.addressComponents ?? [];
// // // //     const find = (...types: string[]) =>
// // // //       (comps.find((c) => types.some((t) => (c.types ?? []).includes(t)))?.longText as string | undefined) ?? "";

// // // //     return {
// // // //       address: String(place.formattedAddress ?? `${s.main}, ${s.secondary}`).replace(/,\s*Nigeria$/i, ""),
// // // //       city:
// // // //         find("locality") ||
// // // //         find("administrative_area_level_2") ||
// // // //         find("sublocality_level_1") ||
// // // //         find("neighborhood"),
// // // //       state: normaliseState(find("administrative_area_level_1")),
// // // //       lat: place.location.lat() as number,
// // // //       lng: place.location.lng() as number,
// // // //     };
// // // //   }
// // // // }
// // // // Google address lookup (Places API "New") used by checkout.
// // // // Needs VITE_GOOGLE_MAPS_API_KEY in .env. Without it, checkout falls back to a plain address box.

// // // const KEY: string =
// // //   (import.meta as unknown as { env: Record<string, string | undefined> }).env.VITE_GOOGLE_MAPS_API_KEY ?? "";

// // // export const PLACES_ENABLED = !!KEY;

// // // export type PlaceSuggestion = {
// // //   id: string;
// // //   main: string;
// // //   secondary: string;
// // //   // eslint-disable-next-line @typescript-eslint/no-explicit-any
// // //   raw: any;
// // // };

// // // export type PickedPlace = {
// // //   address: string;
// // //   city: string;
// // //   state: string; // normalised to match the STATES list where possible
// // //   lat: number;
// // //   lng: number;
// // // };

// // // /* eslint-disable @typescript-eslint/no-explicit-any */
// // // let loader: Promise<any> | null = null;

// // // function loadMaps(): Promise<any> {
// // //   if (!KEY) return Promise.reject(new Error("Google Maps key missing"));
// // //   const w = window as any;
// // //   if (w.google?.maps?.importLibrary) return Promise.resolve(w.google);
// // //   if (!loader) {
// // //     loader = new Promise((resolve, reject) => {
// // //       const s = document.createElement("script");
// // //       s.src = `https://maps.googleapis.com/maps/api/js?key=${encodeURIComponent(KEY)}&v=weekly&loading=async`;
// // //       s.async = true;
// // //       s.onload = () => resolve((window as any).google);
// // //       s.onerror = () => {
// // //         loader = null;
// // //         reject(new Error("Could not load Google Maps."));
// // //       };
// // //       document.head.appendChild(s);
// // //     });
// // //   }
// // //   return loader;
// // // }

// // // export function normaliseState(raw: string) {
// // //   const s = raw.replace(/\s+State$/i, "").trim();
// // //   if (/federal capital territory|abuja/i.test(s)) return "FCT Abuja";
// // //   return s;
// // // }

// // // /** One typing session: suggestions are billed together with the final place pick. */
// // // export class PlacesSession {
// // //   private token: any = null;

// // //   async suggest(input: string): Promise<PlaceSuggestion[]> {
// // //     const g = await loadMaps();
// // //     const { AutocompleteSuggestion, AutocompleteSessionToken } = await g.maps.importLibrary("places");
// // //     if (!this.token) this.token = new AutocompleteSessionToken();
// // //     const { suggestions } = await AutocompleteSuggestion.fetchAutocompleteSuggestions({
// // //       input,
// // //       sessionToken: this.token,
// // //       includedRegionCodes: ["ng"],
// // //     });
// // //     return (suggestions as any[])
// // //       .filter((s) => s.placePrediction)
// // //       .slice(0, 5)
// // //       .map((s) => {
// // //         const p = s.placePrediction;
// // //         return {
// // //           id: p.placeId as string,
// // //           main: (p.mainText?.text ?? p.text?.text ?? "") as string,
// // //           secondary: (p.secondaryText?.text ?? "") as string,
// // //           raw: p,
// // //         };
// // //       });
// // //   }

// // //   async pick(s: PlaceSuggestion): Promise<PickedPlace> {
// // //     const place = s.raw.toPlace();
// // //     await place.fetchFields({ fields: ["formattedAddress", "location", "addressComponents"] });
// // //     this.token = null; // the session ends when a place is chosen

// // //     const comps: any[] = place.addressComponents ?? [];
// // //     const find = (...types: string[]) =>
// // //       (comps.find((c) => types.some((t) => (c.types ?? []).includes(t)))?.longText as string | undefined) ?? "";

// // //     return {
// // //       address: String(place.formattedAddress ?? `${s.main}, ${s.secondary}`).replace(/,\s*Nigeria$/i, ""),
// // //       city:
// // //         find("locality") ||
// // //         find("administrative_area_level_2") ||
// // //         find("sublocality_level_1") ||
// // //         find("neighborhood"),
// // //       state: normaliseState(find("administrative_area_level_1")),
// // //       lat: place.location.lat() as number,
// // //       lng: place.location.lng() as number,
// // //     };
// // //   }
// // // }
// // // Google address lookup (Places API "New") used by checkout.
// // // Needs VITE_GOOGLE_MAPS_API_KEY in .env. Without it, checkout falls back to a plain address box.

// // const KEY: string =
// //   (import.meta as unknown as { env: Record<string, string | undefined> }).env.VITE_GOOGLE_MAPS_API_KEY ?? "";

// // export const PLACES_ENABLED = !!KEY;

// // export type PlaceSuggestion = {
// //   id: string;
// //   main: string;
// //   secondary: string;
// //   // eslint-disable-next-line @typescript-eslint/no-explicit-any
// //   raw: any;
// // };

// // export type PickedPlace = {
// //   address: string;
// //   city: string;
// //   state: string; // normalised to match the STATES list where possible
// //   lat: number;
// //   lng: number;
// // };

// // /* eslint-disable @typescript-eslint/no-explicit-any */
// // let loader: Promise<any> | null = null;

// // function loadMaps(): Promise<any> {
// //   if (!KEY) return Promise.reject(new Error("Google Maps key missing"));
// //   const w = window as any;
// //   if (w.google?.maps?.importLibrary) return Promise.resolve(w.google);
// //   if (!loader) {
// //     loader = new Promise((resolve, reject) => {
// //       const s = document.createElement("script");
// //       s.src = `https://maps.googleapis.com/maps/api/js?key=${encodeURIComponent(KEY)}&v=weekly&loading=async`;
// //       s.async = true;
// //       s.onload = () => resolve((window as any).google);
// //       s.onerror = () => {
// //         loader = null;
// //         reject(new Error("Could not load Google Maps."));
// //       };
// //       document.head.appendChild(s);
// //     });
// //   }
// //   return loader;
// // }

// // export function normaliseState(raw: string) {
// //   const s = raw.replace(/\s+State$/i, "").trim();
// //   if (/federal capital territory|abuja/i.test(s)) return "FCT Abuja";
// //   return s;
// // }

// // /** One typing session: suggestions are billed together with the final place pick. */
// // export class PlacesSession {
// //   private token: any = null;

// //   async suggest(input: string): Promise<PlaceSuggestion[]> {
// //     const g = await loadMaps();
// //     const { AutocompleteSuggestion, AutocompleteSessionToken } = await g.maps.importLibrary("places");
// //     if (!this.token) this.token = new AutocompleteSessionToken();
// //     const { suggestions } = await AutocompleteSuggestion.fetchAutocompleteSuggestions({
// //       input,
// //       sessionToken: this.token,
// //       includedRegionCodes: ["ng"],
// //     });
// //     return (suggestions as any[])
// //       .filter((s) => s.placePrediction)
// //       .slice(0, 5)
// //       .map((s) => {
// //         const p = s.placePrediction;
// //         return {
// //           id: p.placeId as string,
// //           main: (p.mainText?.text ?? p.text?.text ?? "") as string,
// //           secondary: (p.secondaryText?.text ?? "") as string,
// //           raw: p,
// //         };
// //       });
// //   }

// //   async pick(s: PlaceSuggestion): Promise<PickedPlace> {
// //     const place = s.raw.toPlace();
// //     await place.fetchFields({ fields: ["formattedAddress", "location", "addressComponents"] });
// //     this.token = null; // the session ends when a place is chosen

// //     const comps: any[] = place.addressComponents ?? [];
// //     const find = (...types: string[]) =>
// //       (comps.find((c) => types.some((t) => (c.types ?? []).includes(t)))?.longText as string | undefined) ?? "";

// //     return {
// //       address: String(place.formattedAddress ?? `${s.main}, ${s.secondary}`).replace(/,\s*Nigeria$/i, ""),
// //       city:
// //         find("locality") ||
// //         find("administrative_area_level_2") ||
// //         find("sublocality_level_1") ||
// //         find("neighborhood"),
// //       state: normaliseState(find("administrative_area_level_1")),
// //       lat: place.location.lat() as number,
// //       lng: place.location.lng() as number,
// //     };
// //   }
// // }
// // Google address lookup (Places API "New") used by checkout.
// // Needs VITE_GOOGLE_MAPS_API_KEY in .env. Without it, checkout falls back to a plain address box.

// const KEY: string =
//   (import.meta as unknown as { env: Record<string, string | undefined> }).env.VITE_GOOGLE_MAPS_API_KEY ?? "";

// export const PLACES_ENABLED = !!KEY;
// export const IS_DEV = !!(import.meta as unknown as { env: { DEV?: boolean } }).env.DEV;

// /** Last problem Google reported (bad key, referrer blocked, billing off, API not enabled...). */
// let problem = "";
// export const getPlacesProblem = () => problem;

// export type PlaceSuggestion = {
//   id: string;
//   main: string;
//   secondary: string;
//   // eslint-disable-next-line @typescript-eslint/no-explicit-any
//   raw: any;
// };

// export type PickedPlace = {
//   address: string;
//   city: string;
//   state: string; // normalised to match the STATES list where possible
//   lat: number;
//   lng: number;
// };

// /* eslint-disable @typescript-eslint/no-explicit-any */
// let loader: Promise<any> | null = null;

// function loadMaps(): Promise<any> {
//   if (!KEY) return Promise.reject(new Error("VITE_GOOGLE_MAPS_API_KEY is missing from your .env file"));
//   const w = window as any;
//   // Google calls this when it rejects the key (wrong key, referrer not allowed, billing off, API not enabled).
//   w.gm_authFailure = () => {
//     problem = "Google rejected the key. Check: billing is on, Maps JavaScript API and Places API (New) are enabled, and your site address (for example http://localhost:5173/*) is allowed in the key's website restrictions.";
//     console.error("[Google Maps]", problem);
//   };
//   if (w.google?.maps?.importLibrary) return Promise.resolve(w.google);
//   if (!loader) {
//     loader = new Promise((resolve, reject) => {
//       const s = document.createElement("script");
//       s.src = `https://maps.googleapis.com/maps/api/js?key=${encodeURIComponent(KEY)}&v=weekly&loading=async`;
//       s.async = true;
//       s.onload = () => resolve((window as any).google);
//       s.onerror = () => {
//         loader = null;
//         reject(new Error("Could not load Google Maps."));
//       };
//       document.head.appendChild(s);
//     });
//   }
//   return loader;
// }

// export function normaliseState(raw: string) {
//   const s = raw.replace(/\s+State$/i, "").trim();
//   if (/federal capital territory|abuja/i.test(s)) return "FCT Abuja";
//   return s;
// }

// /** One typing session: suggestions are billed together with the final place pick. */
// export class PlacesSession {
//   private token: any = null;

//   async suggest(input: string): Promise<PlaceSuggestion[]> {
//     const g = await loadMaps();
//     const { AutocompleteSuggestion, AutocompleteSessionToken } = await g.maps.importLibrary("places");
//     if (!this.token) this.token = new AutocompleteSessionToken();
//     const { suggestions } = await AutocompleteSuggestion.fetchAutocompleteSuggestions({
//       input,
//       sessionToken: this.token,
//       includedRegionCodes: ["ng"],
//     });
//     return (suggestions as any[])
//       .filter((s) => s.placePrediction)
//       .slice(0, 5)
//       .map((s) => {
//         const p = s.placePrediction;
//         return {
//           id: p.placeId as string,
//           main: (p.mainText?.text ?? p.text?.text ?? "") as string,
//           secondary: (p.secondaryText?.text ?? "") as string,
//           raw: p,
//         };
//       });
//   }

//   async pick(s: PlaceSuggestion): Promise<PickedPlace> {
//     const place = s.raw.toPlace();
//     await place.fetchFields({ fields: ["formattedAddress", "location", "addressComponents"] });
//     this.token = null; // the session ends when a place is chosen

//     const comps: any[] = place.addressComponents ?? [];
//     const find = (...types: string[]) =>
//       (comps.find((c) => types.some((t) => (c.types ?? []).includes(t)))?.longText as string | undefined) ?? "";

//     return {
//       address: String(place.formattedAddress ?? `${s.main}, ${s.secondary}`).replace(/,\s*Nigeria$/i, ""),
//       city:
//         find("locality") ||
//         find("administrative_area_level_2") ||
//         find("sublocality_level_1") ||
//         find("neighborhood"),
//       state: normaliseState(find("administrative_area_level_1")),
//       lat: place.location.lat() as number,
//       lng: place.location.lng() as number,
//     };
//   }
// }
// Address suggestions used by checkout. Each suggestion carries map coordinates.
//  - With VITE_GOOGLE_MAPS_API_KEY in .env: Google Places (best quality, needs a billing-enabled key).
//  - Without it, or if Google fails: free OpenStreetMap search via Photon (no key, no card).

const KEY: string =
  (import.meta as unknown as { env: Record<string, string | undefined> }).env.VITE_GOOGLE_MAPS_API_KEY ?? "";

export const PLACES_ENABLED = true; // always on: free OpenStreetMap is the fallback
export const USING_GOOGLE = !!KEY;
export const IS_DEV = !!(import.meta as unknown as { env: { DEV?: boolean } }).env.DEV;

/** Last problem Google reported (bad key, referrer blocked, billing off, API not enabled...). */
let problem = "";
export const getPlacesProblem = () => problem;

export type PlaceSuggestion = {
  provider: "google" | "osm";
  id: string;
  main: string;
  secondary: string;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  raw: any;
};

export type PickedPlace = {
  address: string;
  city: string;
  state: string; // normalised to match the STATES list where possible
  lat: number;
  lng: number;
};

/* eslint-disable @typescript-eslint/no-explicit-any */
let loader: Promise<any> | null = null;
let googleBroken = false;

function loadMaps(): Promise<any> {
  if (!KEY) return Promise.reject(new Error("VITE_GOOGLE_MAPS_API_KEY is missing from your .env file"));
  const w = window as any;
  // Google calls this when it rejects the key (wrong key, referrer not allowed, billing off, API not enabled).
  w.gm_authFailure = () => {
    problem = "Google rejected the key. Check: billing is on, Maps JavaScript API and Places API (New) are enabled, and your site address (for example http://localhost:5173/*) is allowed in the key's website restrictions.";
    console.error("[Google Maps]", problem);
  };
  if (w.google?.maps?.importLibrary) return Promise.resolve(w.google);
  if (!loader) {
    loader = new Promise((resolve, reject) => {
      const s = document.createElement("script");
      s.src = `https://maps.googleapis.com/maps/api/js?key=${encodeURIComponent(KEY)}&v=weekly&loading=async`;
      s.async = true;
      s.onload = () => resolve((window as any).google);
      s.onerror = () => {
        loader = null;
        reject(new Error("Could not load Google Maps."));
      };
      document.head.appendChild(s);
    });
  }
  return loader;
}

export function normaliseState(raw: string) {
  const s = raw.replace(/\s+State$/i, "").trim();
  if (/federal capital territory|abuja/i.test(s)) return "FCT Abuja";
  return s;
}

/* ---------------- free fallback: OpenStreetMap through Photon ---------------- */
async function suggestOSM(input: string): Promise<PlaceSuggestion[]> {
  // bbox = Nigeria. Photon is free and made for search-as-you-type.
  const url = `https://photon.komoot.io/api/?q=${encodeURIComponent(input)}&limit=8&lang=en&bbox=2.6,4.2,14.7,13.9`;
  const res = await fetch(url);
  if (!res.ok) throw new Error(`Address search failed (${res.status}).`);
  const data = await res.json();
  const out: PlaceSuggestion[] = [];
  for (const f of (data.features ?? []) as any[]) {
    const p = f.properties ?? {};
    const c = f.geometry?.coordinates;
    if (p.countrycode && p.countrycode !== "NG") continue;
    if (!Array.isArray(c)) continue;
    const street = [p.housenumber, p.street].filter(Boolean).join(" ");
    const main = String(p.name ?? street ?? "").trim() || street;
    if (!main) continue;
    const secondary = [p.name && street ? street : "", p.district, p.city ?? p.county, p.state]
      .filter((x, i, a) => x && a.indexOf(x) === i && x !== main)
      .join(", ");
    out.push({
      provider: "osm",
      id: `${p.osm_type ?? ""}${p.osm_id ?? out.length}`,
      main,
      secondary,
      raw: { p, lat: c[1], lng: c[0], street },
    });
    if (out.length >= 5) break;
  }
  return out;
}

function pickOSM(s: PlaceSuggestion): PickedPlace {
  const { p, lat, lng, street } = s.raw;
  const first = street && p.name && p.name !== street ? `${p.name}, ${street}` : street || p.name || s.main;
  const city = p.city ?? p.county ?? p.district ?? "";
  const address = [first, p.district && p.district !== city ? p.district : "", city, p.state]
    .filter((x, i, a) => x && a.indexOf(x) === i)
    .join(", ");
  return { address, city, state: normaliseState(String(p.state ?? "")), lat: Number(lat), lng: Number(lng) };
}

/** One typing session: Google suggestions are billed together with the final place pick. */
export class PlacesSession {
  private token: any = null;

  /** Google first (if a key is set); if it fails for any reason, the free OpenStreetMap search takes over. */
  async suggest(input: string): Promise<PlaceSuggestion[]> {
    if (KEY && !googleBroken) {
      try {
        const g = await this.suggestGoogle(input);
        if (g.length > 0) return g;
      } catch (e) {
        googleBroken = true; // stop calling a key that Google rejects; use the free search from now on
        console.warn("[Address suggestions] Google failed, using free OpenStreetMap search instead.", e);
      }
    }
    return suggestOSM(input);
  }

  private async suggestGoogle(input: string): Promise<PlaceSuggestion[]> {
    const g = await loadMaps();
    const { AutocompleteSuggestion, AutocompleteSessionToken } = await g.maps.importLibrary("places");
    if (!this.token) this.token = new AutocompleteSessionToken();
    const { suggestions } = await AutocompleteSuggestion.fetchAutocompleteSuggestions({
      input,
      sessionToken: this.token,
      includedRegionCodes: ["ng"],
    });
    return (suggestions as any[])
      .filter((s) => s.placePrediction)
      .slice(0, 5)
      .map((s) => {
        const p = s.placePrediction;
        return {
          provider: "google" as const,
          id: p.placeId as string,
          main: (p.mainText?.text ?? p.text?.text ?? "") as string,
          secondary: (p.secondaryText?.text ?? "") as string,
          raw: p,
        };
      });
  }

  async pick(s: PlaceSuggestion): Promise<PickedPlace> {
    if (s.provider === "osm") return pickOSM(s);
    const place = s.raw.toPlace();
    await place.fetchFields({ fields: ["formattedAddress", "location", "addressComponents"] });
    this.token = null; // the session ends when a place is chosen

    const comps: any[] = place.addressComponents ?? [];
    const find = (...types: string[]) =>
      (comps.find((c) => types.some((t) => (c.types ?? []).includes(t)))?.longText as string | undefined) ?? "";

    return {
      address: String(place.formattedAddress ?? `${s.main}, ${s.secondary}`).replace(/,\s*Nigeria$/i, ""),
      city:
        find("locality") ||
        find("administrative_area_level_2") ||
        find("sublocality_level_1") ||
        find("neighborhood"),
      state: normaliseState(find("administrative_area_level_1")),
      lat: place.location.lat() as number,
      lng: place.location.lng() as number,
    };
  }
}