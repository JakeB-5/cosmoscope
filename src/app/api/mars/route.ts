import { getMarsPhotos } from "@/lib/nasa";
import { NextResponse } from "next/server";

export const revalidate = 86400;

export async function GET() {
  try {
    const data = await getMarsPhotos();
    return NextResponse.json(data.photos.slice(0, 12));
  } catch (e) {
    return NextResponse.json({ error: String(e) }, { status: 500 });
  }
}
