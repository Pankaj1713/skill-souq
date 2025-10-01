import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const url = `${process.env.NEXT_PUBLIC_API_URL}/home/markLectureComplete`;

    const contentType = req.headers.get("content-type") || "application/json";
    const tokenFromHeader = req.headers.get("token");
    const { searchParams } = new URL(req.url);
    const tokenFromQuery = searchParams.get("token");

    const token = tokenFromHeader || tokenFromQuery || "";

    const body = await req.text();

    const res = await fetch(url, {
      method: "PUT",
      headers: {
        "Content-Type": contentType,
        ...(token ? { token } : {}),
      },
      body,
      keepalive: true,
    });

    const data = await res.text();
    return new NextResponse(data, { status: res.status });
  } catch (err) {
    return NextResponse.json({ error: "Failed to save progress" }, { status: 500 });
  }
}

export async function OPTIONS() {
  return NextResponse.json({}, { status: 200 });
}


