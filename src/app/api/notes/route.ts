import { NextResponse } from "next/server";
import { getSessionUser } from "@/lib/auth";
import { getPrisma } from "@/lib/prisma";
import { noteUpdateSchema } from "@/lib/validation";

export async function GET() {
  const session = await getSessionUser();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const prisma = getPrisma();
  if (!prisma) {
    return NextResponse.json({ error: "Database tidak aktif" }, { status: 503 });
  }

  const note = await prisma.starNote.findUnique({
    where: { userId: session.userId },
    select: { content: true, updatedAt: true },
  });

  return NextResponse.json({ content: note?.content ?? "" });
}

export async function PUT(request: Request) {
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

  const parsed = noteUpdateSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message ?? "Catatan tidak valid" },
      { status: 422 }
    );
  }

  const note = await prisma.starNote.upsert({
    where: { userId: session.userId },
    create: { userId: session.userId, content: parsed.data.content },
    update: { content: parsed.data.content },
    select: { content: true, updatedAt: true },
  });

  return NextResponse.json({ content: note.content, updatedAt: note.updatedAt });
}
