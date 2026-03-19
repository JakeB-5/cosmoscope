import { getApod } from "@/lib/nasa";
import { NextResponse } from "next/server";

export const revalidate = 3600;

export async function GET() {
  try {
    const data = await getApod();
    return NextResponse.json(data);
  } catch (e) {
    return NextResponse.json({ error: String(e) }, { status: 500 });
  }
}
