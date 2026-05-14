import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import Product from "@/models/Product";

export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const cookieStore = await cookies();
  const isLoggedIn = cookieStore.get("admin-auth")?.value;

  if (!isLoggedIn) {
    return new Response("Unauthorized", { status: 401 });
  }

  try {
    await connectDB();

    const { id } = await params;

    const product = await Product.findById(id);

    if (!product) {
      return NextResponse.json(
        { error: "Product not found" },
        { status: 404 }
      );
    }

    // 🔥 Toggle Active State Instead of Deleting
    product.isActive = !product.isActive;
    await product.save();

    return NextResponse.json({
      message: product.isActive
        ? "Product restored"
        : "Product archived",
      isActive: product.isActive,
    });

  } catch (error) {
    return NextResponse.json(
      { error: "Failed to update product" },
      { status: 500 }
    );
  }
}

export async function PUT(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const cookieStore = await cookies();
  const isLoggedIn = cookieStore.get("admin-auth")?.value;

  if (!isLoggedIn) {
    return new Response("Unauthorized", { status: 401 });
  }

  try {
    await connectDB();

    const { id } = await params;
    const body = await req.json();

    const updatedProduct = await Product.findByIdAndUpdate(
      id,
      body,
      { new: true }
    );

    return NextResponse.json(updatedProduct);

  } catch (error) {
    return NextResponse.json(
      { error: "Failed to update product" },
      { status: 500 }
    );
  }
}