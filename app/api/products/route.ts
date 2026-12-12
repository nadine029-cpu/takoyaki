
import { NextResponse } from "next/server";
import sql from "@/lib/db";

export async function GET() {
  try {
    const products = await sql`
      SELECT * FROM products ORDER BY id DESC
    `;
    return NextResponse.json(products);
  } catch (error) {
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

    const result = await sql`
      INSERT INTO products (name, price, description, image)
      VALUES (${name}, ${price}, ${description}, ${image})
      RETURNING *
    `;

    return NextResponse.json(result[0]);
  } catch (error) {
    return NextResponse.json(
      { error: "Gagal menambahkan produk" },
      { status: 500 }
    );
  }
}
