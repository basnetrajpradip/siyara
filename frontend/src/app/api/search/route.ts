import { type NextRequest, NextResponse } from "next/server"
import { searchProducts } from "@/lib/products"

/**
 * GET /api/search?q=saree → Product[]
 *
 * A Route Handler: a route.ts file answers HTTP requests instead of rendering a page. It runs
 * on the server, so it can call getProducts() (and, through it, data.ts) while the search
 * dialog in the browser only sees the JSON. When the backend ships a search endpoint, the
 * dialog can call that instead and this file goes away.
 */
export async function GET(request: NextRequest) {
  const query = request.nextUrl.searchParams.get("q") ?? ""
  const products = await searchProducts(query.slice(0, 100))
  return NextResponse.json(products)
}
