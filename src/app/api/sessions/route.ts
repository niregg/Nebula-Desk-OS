import { NextResponse } from "next/server";
import { getSessionUser } from "@/lib/auth";
import { getPrisma } from "@/lib/prisma";
import { sessionCompleteSchema } from "@/lib/validation";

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

  const parsed = sessionCompleteSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message ?? "Data sesi tidak valid" },
      { status: 422 }
    );
  }

  const earnedXp =
    parsed.data.mode === "focus"
      ? Math.max(10, Math.round(parsed.data.durationSecs / 60) * 2)
      : 5;

  const result = await prisma.$transaction(async (tx) => {
    const focusSession = await tx.focusSession.create({
      data: {
        userId: session.userId,
        mode: parsed.data.mode,
        durationSecs: parsed.data.durationSecs,
        earnedXp,
      },
      select: { id: true, mode: true, durationSecs: true, earnedXp: true, completedAt: true },
    });

    const user = await tx.user.update({
      where: { id: session.userId },
      data: { stardust: { increment: earnedXp } },
      select: { stardust: true },
    });

    return { focusSession, stardust: user.stardust };
  });

  return NextResponse.json(result, { status: 201 });
}
