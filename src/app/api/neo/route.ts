import { getNeoFeed } from "@/lib/nasa";
import { NextResponse } from "next/server";

export const revalidate = 3600;

export async function GET() {
  try {
    const data = await getNeoFeed();
    return NextResponse.json(data);
  } catch (e) {
    return NextResponse.json({ error: String(e) }, { status: 500 });
  }
}
