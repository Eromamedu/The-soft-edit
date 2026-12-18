// // import { createClient } from "@supabase/supabase-js";

// // const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
// // const supabaseKey = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY;

// // if (!supabaseUrl || !supabaseKey) {
// //   throw new Error(
// //     "Supabase configuration is missing. Check your .env.local file.",
// //   );
// // }

// // export const supabase = createClient(supabaseUrl, supabaseKey, {
// //   auth: {
// //     persistSession: true,
// //     autoRefreshToken: true,
// //     detectSessionInUrl: true, 
// //   },
// // });
// import { createClient } from "@supabase/supabase-js";

// const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
// const supabaseKey = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY;

// if (!supabaseUrl || !supabaseKey) {
//   throw new Error(
//     "Supabase configuration is missing. Check your .env.local file.",
//   );
// }

// /** Store client: customers sign in and shop with this one. */
// export const supabase = createClient(supabaseUrl, supabaseKey, {
//   auth: {
//     persistSession: true,
//     autoRefreshToken: true,
//     detectSessionInUrl: true,
//   },
// });

// /**
//  * Admin client: used only by the admin pages.
//  * It keeps its session under a different storage key, so signing in to the
//  * admin dashboard never logs anyone in on the store (and the other way round).
//  */
// export const supabaseAdmin = createClient(supabaseUrl, supabaseKey, {
//   auth: {
//     storageKey: "softedit-admin-auth",
//     persistSession: true,
//     autoRefreshToken: true,
//     detectSessionInUrl: false,
//   },
// });
import { createClient } from "@supabase/supabase-js";

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseKey = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY;

if (!supabaseUrl || !supabaseKey) {
  throw new Error(
    "Supabase configuration is missing. Check your .env.local file.",
  );
}

/** Store client: customers sign in and shop with this one. */
export const supabase = createClient(supabaseUrl, supabaseKey, {
  auth: {
    persistSession: true,
    autoRefreshToken: true,
    detectSessionInUrl: true,
  },
});

/**
 * Admin client: used only by the admin pages.
 * It keeps its session under a different storage key, so signing in to the
 * admin dashboard never logs anyone in on the store (and the other way round).
 */
export const supabaseAdmin = createClient(supabaseUrl, supabaseKey, {
  auth: {
    storageKey: "softedit-admin-auth",
    persistSession: true,
    autoRefreshToken: true,
    detectSessionInUrl: false,
  },
});