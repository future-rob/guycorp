import { NextResponse } from "next/server";

export async function GET() {
  try {
    // Get approximate location from IP
    const response = await fetch("https://ipapi.co/json/");

    if (!response.ok) {
      throw new Error(`IP API error: ${response.status}`);
    }

    const data = await response.json();
    return NextResponse.json(data);
  } catch (error) {
    console.error("Failed to fetch location by IP:", error);
    return NextResponse.json(
      { error: "Failed to fetch location data" },
      { status: 500 }
    );
  }
}

