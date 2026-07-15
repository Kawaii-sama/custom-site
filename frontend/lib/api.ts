const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:4000/api";

export interface Product {
  id: string;
  name: string;
  slug: string;
  description: string;
  url: string;
  tags: string[];
  glowColor: "purple" | "mint" | "pink";
}

export interface ContactPayload {
  firstName: string;
  lastName: string;
  email: string;
  message: string;
}

/**
 * GET /api/products
 * Falls back to null on failure so the UI can render local
 * fallback data instead of crashing (useful while the backend
 * isn't running yet, e.g. in a static demo).
 */
export async function fetchProducts(): Promise<Product[] | null> {
  try {
    const res = await fetch(`${API_URL}/products`, { cache: "no-store" });
    if (!res.ok) return null;
    return (await res.json()) as Product[];
  } catch {
    return null;
  }
}

/**
 * POST /api/contact
 */
export async function submitContactForm(payload: ContactPayload) {
  const res = await fetch(`${API_URL}/contact`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });

  if (!res.ok) {
    const body = await res.json().catch(() => null);
    throw new Error(body?.message ?? "Something went wrong. Please try again.");
  }

  return res.json();
}
