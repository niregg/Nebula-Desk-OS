import { NextResponse } from "next/server";
import { getSessionUser } from "@/lib/auth";
import { getPrisma } from "@/lib/prisma";
import { questCreateSchema } from "@/lib/validation";

export async function GET() {
  const session = await getSessionUser();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const prisma = getPrisma();
  if (!prisma) {
    return NextResponse.json({ error: "Database tidak aktif" }, { status: 503 });
  }

  const quests = await prisma.questItem.findMany({
    where: { userId: session.userId },
    orderBy: { createdAt: "desc" },
    take: 100,
    select: { id: true, title: true, xpReward: true, completed: true, createdAt: true },
  });

  return NextResponse.json({ quests });
}

export async function POST(request: Request) {
  const session = await getSessionUser();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const prisma = getPrisma();
  if (!prisma) {
    return NextResponse.json({ error: "Database tidak aktif" }, { status: 503 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Payload JSON tidak valid" }, { status: 400 });
  }

  const parsed = questCreateSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message ?? "Data quest tidak valid" },
      { status: 422 }
    );
  }

  const quest = await prisma.questItem.create({
    data: {
      userId: session.userId,
      title: parsed.data.title,
      xpReward: parsed.data.xpReward,
    },
    select: { id: true, title: true, xpReward: true, completed: true, createdAt: true },
  });

  return NextResponse.json({ quest }, { status: 201 });
}
