import { cookies } from "next/headers";
import { NextResponse } from "next/server";

export async function POST() {
  const cookieStore = await cookies();

  // Clear the admin cookie
  cookieStore.set("admin-auth", "", {
    httpOnly: true,
    expires: new Date(0), // expire immediately
    path: "/",
  });

  return NextResponse.json({ message: "Logged out successfully" });
}