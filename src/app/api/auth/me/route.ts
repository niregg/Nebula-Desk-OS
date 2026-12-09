import { NextResponse } from "next/server";
import { getSessionUser } from "@/lib/auth";
import { getPrisma, isDatabaseConfigured } from "@/lib/prisma";

export async function GET() {
  const mode = isDatabaseConfigured() ? "cloud" : "guest";
  const session = await getSessionUser();
  if (!session) {
    return NextResponse.json({ user: null, mode });
  }

  const prisma = getPrisma();
  if (!prisma) {
    return NextResponse.json({ user: null, mode });
  }

  const user = await prisma.user.findUnique({
    where: { id: session.userId },
    select: { id: true, email: true, username: true, stardust: true },
  });

  return NextResponse.json({ user: user ?? null, mode });
}
