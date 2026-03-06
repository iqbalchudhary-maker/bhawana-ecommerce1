import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

// GET ALL PRODUCTS
export async function GET() {
  const products = await prisma.product.findMany({
    orderBy: { createdAt: "desc" },
  });

  return NextResponse.json(products);
}

// CREATE PRODUCT
export async function POST(req: Request) {
  try {
    const data = await req.json();

    const product = await prisma.product.create({
      data: {
        name: data.name,
        description: data.description,
        price: parseFloat(data.price),
        image: data.image,
        stock: parseInt(data.stock),
      },
    });

    return NextResponse.json(product);
  } catch (error) {
    return NextResponse.json(
      { message: "Error creating product" },
      { status: 500 }
    );
  }
}