import { cookies } from "next/headers";
import { redirect } from "next/navigation";

export const SESSION_COOKIE = "au_session";

export async function isLoggedIn() {
  const store = await cookies();
  return store.get(SESSION_COOKIE)?.value === "1";
}

export async function requireLogin() {
  if (!(await isLoggedIn())) redirect("/login");
}
