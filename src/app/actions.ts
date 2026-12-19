"use server";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { DEMO_USER } from "@/lib/data";
import { SESSION_COOKIE } from "@/lib/auth";

export async function login(formData: FormData) {
  const username = String(formData.get("username") || "").trim();
  const password = String(formData.get("password") || "");
  const captcha = String(formData.get("captcha") || "").trim();
  const expected = String(formData.get("captchaAnswer") || "").trim();

  if (captcha !== expected) {
    redirect("/login?error=captcha");
  }
  if (username !== DEMO_USER.username || password !== DEMO_USER.password) {
    redirect("/login?error=creds");
  }
  const store = await cookies();
  store.set(SESSION_COOKIE, "1", { httpOnly: true, path: "/" });
  redirect("/dashboard");
}

export async function logout() {
  const store = await cookies();
  store.delete(SESSION_COOKIE);
  redirect("/login");
}
