import { NextResponse } from "next/server";
import { isDatabaseConfigured } from "@/lib/prisma";

export async function GET() {
  return NextResponse.json({
    ok: true,
    app: "NebulaDesk OS",
    mode: isDatabaseConfigured() ? "cloud" : "guest",
  });
}
