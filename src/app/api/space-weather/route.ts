import { getDonkiNotifications } from "@/lib/nasa";
import { NextResponse } from "next/server";

export const revalidate = 3600;

export async function GET() {
  try {
    const events = await getDonkiNotifications();
    const solarFlares = events.filter((e) => e.messageType === "FLR");
    const geomagneticStorms = events.filter((e) => e.messageType === "GST");
    return NextResponse.json({ solarFlares, geomagneticStorms });
  } catch (e) {
    return NextResponse.json({ solarFlares: [], geomagneticStorms: [] });
  }
}
