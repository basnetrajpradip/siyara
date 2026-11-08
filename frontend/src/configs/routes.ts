// /cart is not here: guests can fill and view a bag (it lives in localStorage), like most shops.
// Login is asked for at /checkout. Revisit with the backend teammate once the server cart exists.
export const protectedRoutes = ["/dashboard", "/profile", "/orders", "/checkout"]
export const guestOnlyRoutes = ["/login", "/register", "/forgot-password", "/verify-otp", "/reset-password"]

export function isProtectedRoute(pathname: string) {
  return protectedRoutes.some((route) => pathname.startsWith(route))
}

export function isGuestOnlyRoute(pathname: string) {
  return guestOnlyRoutes.some((route) => pathname.startsWith(route))
}
