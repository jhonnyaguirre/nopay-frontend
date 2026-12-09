import { NextResponse } from "next/server";

const UPSTREAM =
  "https://restcountries.com/v3.1/all?fields=name,cca2,flag,translations";

export async function GET() {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 10000);

  try {
    const response = await fetch(UPSTREAM, {
      headers: {
        Accept: "application/json",
      },
      signal: controller.signal,
      next: {
        revalidate: 86400,
      },
    });

    if (!response.ok) {
      return NextResponse.json(
        {
          error: "No se pudo consultar el catálogo de países.",
          upstreamStatus: response.status,
        },
        { status: 502 }
      );
    }

    const data = await response.json();

    if (!Array.isArray(data)) {
      return NextResponse.json(
        { error: "El proveedor de países devolvió un formato inesperado." },
        { status: 502 }
      );
    }

    return NextResponse.json(data, {
      headers: {
        "Cache-Control":
          "public, s-maxage=86400, stale-while-revalidate=604800",
      },
    });
  } catch (error) {
    console.error("Error proxy países:", error);

    return NextResponse.json(
      { error: "No fue posible conectar con el catálogo de países." },
      { status: 502 }
    );
  } finally {
    clearTimeout(timeout);
  }
}