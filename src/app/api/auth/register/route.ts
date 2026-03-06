import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function POST(req: Request) {
  try {
    const { username, password } = await req.json();

    // Naya user save karein
    const newUser = await prisma.admin.create({
      data: {
        username: username,
        password: password,
      },
    });

    return NextResponse.json({ message: "User created successfully", user: newUser });
  } catch (error) {
    console.error("Registration error:", error);
    return NextResponse.json({ message: "Error creating user" }, { status: 500 });
  }
}