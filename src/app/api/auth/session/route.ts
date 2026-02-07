import { NextResponse } from "next/server";
import { getSession } from "@/lib/auth";

export async function GET() {
  try {
    const session = await getSession();

    if (!session.isLoggedIn) {
      return NextResponse.json({ isLoggedIn: false });
    }

    return NextResponse.json({
      isLoggedIn: true,
      username: session.username,
      role: session.role,
    });
  } catch (error) {
    console.error("Get session error:", error);
    return NextResponse.json({ isLoggedIn: false });
  }
}
