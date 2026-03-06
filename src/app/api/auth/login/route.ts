import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import jwt from "jsonwebtoken";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { username, password } = body;

    console.log("DEBUG: Request received for username:", username);

    // 1. Database se user dhundna (Case-insensitive)
    const admin = await prisma.admin.findFirst({
      where: { 
        username: { 
          equals: username, 
          mode: 'insensitive' 
        } 
      },
    });

    console.log("DEBUG: Database result:", admin);

    // 2. Agar user nahi mila
    if (!admin) {
      console.log("Error: User not found in database.");
      return NextResponse.json({ message: "Invalid credentials" }, { status: 401 });
    }

    // 3. Password check
    if (password !== admin.password) {
      console.log("Error: Password mismatch.");
      return NextResponse.json({ message: "Invalid credentials" }, { status: 401 });
    }

    // 4. Token generation
    const secret = process.env.JWT_SECRET || "supersecret_key_123";
    const token = jwt.sign({ adminId: admin.id }, secret, { expiresIn: "1d" });

    const response = NextResponse.json({ message: "Login successful" });

    // 5. Cookie set karna
    response.cookies.set("token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      path: "/",
    });

    return response;

  } catch (error) {
    console.error("DEBUG: Server error:", error);
    return NextResponse.json({ message: "Server error" }, { status: 500 });
  }
}