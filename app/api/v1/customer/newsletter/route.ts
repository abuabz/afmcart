import { NextResponse } from "next/server";
import { z } from "zod";
import { connectDB } from "@/lib/backend/db";
import { NewsletterSubscriber } from "@/lib/backend/models/newsletterSubscriber.model";

const schema = z.object({ email: z.string().trim().toLowerCase().email().max(254) });

export async function POST(request: Request) {
  const parsed = schema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) {
    return NextResponse.json({ success: false, message: "Enter a valid email address." }, { status: 400 });
  }

  try {
    await connectDB();
    const { email } = parsed.data;
    await NewsletterSubscriber.updateOne({ email }, { $setOnInsert: { email } }, { upsert: true });
    return NextResponse.json({ success: true }, { status: 201 });
  } catch {
    return NextResponse.json({ success: false, message: "Could not subscribe right now. Try again later." }, { status: 500 });
  }
}
