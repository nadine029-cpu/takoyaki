
import { NextResponse } from "next/server";
import sql from "@/lib/db";

export async function GET() {
  try {
    const products = await sql`
      SELECT * FROM products ORDER BY id DESC
    `;
    return NextResponse.json(products);
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { error: "Gagal mengambil produk" },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, price, description, image } = body;

    if (!name?.trim() || !Number.isInteger(Number(price)) || Number(price) <= 0 || !description?.trim()) {
      return NextResponse.json(
        { error: "Data produk tidak valid" },
        { status: 400 }
      );
    }

    const result = await sql`
      INSERT INTO products (name, price, description, image)
      VALUES (
        ${name.trim()},
        ${Number(price)},
        ${description.trim()},
        ${image || "https://images.unsplash.com/photo-1563245372-f21724e3856d?w=600"}
      )
      RETURNING *
    `;

    return NextResponse.json(result[0], { status: 201 });
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { error: "Gagal menambahkan produk" },
      { status: 500 }
    );
  }
}

export async function DELETE(request: Request) {
  try {
    const { id } = await request.json();

    await sql`DELETE FROM products WHERE id = ${Number(id)}`;

    return NextResponse.json({ message: "Produk berhasil dihapus" });
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { error: "Gagal menghapus produk" },
      { status: 500 }
    );
  }
}
