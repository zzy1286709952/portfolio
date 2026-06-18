import { NextRequest, NextResponse } from "next/server";
import { getSessionFromRequest } from "@/lib/admin/session";
import { put } from "@vercel/blob";

export async function POST(request: NextRequest) {
  const session = await getSessionFromRequest(request);
  if (!session) {
    return NextResponse.json({ error: "未登录" }, { status: 401 });
  }

  try {
    const formData = await request.formData();
    const file = formData.get("file") as File;
    const folder = (formData.get("folder") as string) || "general";

    if (!file) {
      return NextResponse.json({ error: "请选择图片" }, { status: 400 });
    }

    // Upload to Vercel Blob
    const blob = await put(folder + "/" + file.name, file, {
      access: "public",
    });

    return NextResponse.json({ url: blob.url });
  } catch (error) {
    console.error("Upload error:", error);
    // Fallback: return a placeholder URL if Vercel Blob is not configured
    return NextResponse.json({
      url: "/img/placeholder.jpg",
      fallback: true,
    });
  }
}
