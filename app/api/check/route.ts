


import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const { url } = await request.json();

    if (typeof url !== "string" || !url.trim()) {
      return NextResponse.json(
        { error: "Please enter a valid URL." },
        { status: 400 }
      );
    }

    const website = new URL(
      url.startsWith("http://") || url.startsWith("https://")
        ? url
        : `https://${url}`
    );

    if (
      !["http:", "https:"].includes(website.protocol) ||
      !website.hostname.includes(".") ||
      website.hostname === "localhost" ||
      website.hostname.endsWith(".local")
    ) {
      return NextResponse.json(
        { error: "Please enter a public website URL." },
        { status: 400 }
      );
    }

    const start = Date.now();

    const response = await fetch(website.toString(), {
      method: "GET",
      signal: AbortSignal.timeout(8000),
      redirect: "manual",
    });

    const responseTime = Date.now() - start;

    return NextResponse.json({
      online: true,
      statusCode: response.status,
      responseTime,
    });
  } catch {
    return NextResponse.json({
      online: false,
      error: "Website could not be reached.",
    });
  }
}
