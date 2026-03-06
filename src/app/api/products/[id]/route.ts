import { NextRequest, NextResponse } from "next/server";

// Next.js 16 mein params hamesha ek Promise hota hai
type RouteContext = {
  params: Promise<{ id: string }>;
};

export async function GET(request: NextRequest, { params }: RouteContext) {
  const { id } = await params;
  return NextResponse.json({ id });
}

export async function DELETE(request: NextRequest, { params }: RouteContext) {
  try {
    const { id } = await params;
    // Aapka database delete logic yahan aayega
    // await prisma.product.delete({ where: { id } });
    return NextResponse.json({ message: "Product deleted", id });
  } catch (error) {
    return NextResponse.json({ error: "Failed to delete" }, { status: 500 });
  }
}