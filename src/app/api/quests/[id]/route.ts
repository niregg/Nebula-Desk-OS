import { NextResponse } from "next/server";
import { getSessionUser } from "@/lib/auth";
import { getPrisma } from "@/lib/prisma";
import { questPatchSchema } from "@/lib/validation";

export async function PATCH(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const session = await getSessionUser();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const prisma = getPrisma();
  if (!prisma) {
    return NextResponse.json({ error: "Database tidak aktif" }, { status: 503 });
  }

  const { id } = await context.params;
  if (!id || id.length > 64) {
    return NextResponse.json({ error: "ID quest tidak valid" }, { status: 400 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Payload JSON tidak valid" }, { status: 400 });
  }

  const parsed = questPatchSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message ?? "Data update tidak valid" },
      { status: 422 }
    );
  }

  const existing = await prisma.questItem.findFirst({
    where: { id, userId: session.userId },
    select: { id: true, completed: true, xpReward: true },
  });
  if (!existing) {
    return NextResponse.json({ error: "Quest tidak ditemukan" }, { status: 404 });
  }

  const becomingCompleted =
    parsed.data.completed === true && existing.completed === false;

  const result = await prisma.$transaction(async (tx) => {
    const updated = await tx.questItem.update({
      where: { id: existing.id },
      data: {
        ...(parsed.data.title !== undefined ? { title: parsed.data.title } : {}),
        ...(parsed.data.completed !== undefined ? { completed: parsed.data.completed } : {}),
      },
      select: { id: true, title: true, xpReward: true, completed: true, createdAt: true },
    });

    let stardustDelta = 0;
    if (becomingCompleted) {
      stardustDelta = existing.xpReward;
      await tx.user.update({
        where: { id: session.userId },
        data: { stardust: { increment: stardustDelta } },
      });
    }

    return { updated, stardustDelta };
  });

  return NextResponse.json({ quest: result.updated, stardustDelta: result.stardustDelta });
}

export async function DELETE(
  _request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const session = await getSessionUser();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const prisma = getPrisma();
  if (!prisma) {
    return NextResponse.json({ error: "Database tidak aktif" }, { status: 503 });
  }

  const { id } = await context.params;
  const deleted = await prisma.questItem.deleteMany({
    where: { id, userId: session.userId },
  });

  if (deleted.count === 0) {
    return NextResponse.json({ error: "Quest tidak ditemukan" }, { status: 404 });
  }

  return NextResponse.json({ ok: true });
}
