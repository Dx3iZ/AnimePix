import { NextResponse } from "next/server";

export async function POST(req: Request) {

  const body = await req.json();
  const imageUrl = body.url;

  const res = await fetch(
    `https://api.trace.moe/search?anilistInfo&url=${encodeURIComponent(imageUrl)}`
  );

  const data = await res.json();

  return NextResponse.json(data);
}