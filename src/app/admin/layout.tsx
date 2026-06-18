import { redirect } from "next/navigation";
import { headers } from "next/headers";
import { verifySession } from "@/lib/admin/session";

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const cookieHeader = (await headers()).get("cookie") || "";
  const cookies = Object.fromEntries(
    cookieHeader.split(";").map((c) => c.trim().split("="))
  );
  const session = await verifySession(cookies["admin_session"]);

  if (!session) {
    redirect("/admin/login");
  }

  return <>{children}</>;
}
