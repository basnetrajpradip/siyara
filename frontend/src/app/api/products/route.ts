import { type NextRequest, NextResponse } from "next/server"
import { getProductsByIds } from "@/lib/products"

/** No real wishlist will hold more; also caps how much work one request can ask for. */
const MAX_IDS = 60

/**
 * GET /api/products?ids=prod_a,prod_b → Product[] (in the order asked, unknown ids skipped)
 *
 * The wishlist page needs it: the wishlist store keeps only product ids in localStorage, which
 * the server can't read, so the page asks for the products from the browser. Same pattern as
 * /api/search. When the backend ships a products-by-ids (or wishlist) endpoint, the page calls
 * that and this file goes away.
 */
export async function GET(request: NextRequest) {
  const ids = (request.nextUrl.searchParams.get("ids") ?? "")
    .split(",")
    .map((id) => id.trim())
    .filter(Boolean)
    .slice(0, MAX_IDS)

  return NextResponse.json(await getProductsByIds(ids))
}
