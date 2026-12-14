import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";

/**
 * Runs on /admin only. Keeps the staff session fresh (Supabase tokens expire after an hour and
 * only a proxy, action or route can write the renewed cookies) and sends signed-out visitors to the login page.
 * This is a quick first check; every admin page and action checks the staff list again on the server.
 */
export async function proxy(request: NextRequest) {
  let response = NextResponse.next({ request });
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_PUBLISHABLE_KEY;
  if (!url || !key) return response;

  const supabase = createServerClient(url, key, {
    cookies: {
      getAll: () => request.cookies.getAll(),
      setAll: (list) => {
        list.forEach(({ name, value }) => request.cookies.set(name, value));
        response = NextResponse.next({ request });
        list.forEach(({ name, value, options }) => response.cookies.set(name, value, options));
      },
    },
  });

  // getClaims() verifies the login token on the server (no network call with this project's
  // ES256 keys) and renews it when it is about to expire. The full check runs in lib/staff.ts.
  const { data } = await supabase.auth.getClaims();
  const onLogin = request.nextUrl.pathname === "/admin/login";
  if (!data?.claims && !onLogin) {
    return NextResponse.redirect(new URL("/admin/login", request.url));
  }
  return response;
}

export const config = { matcher: ["/admin", "/admin/:path*"] };
