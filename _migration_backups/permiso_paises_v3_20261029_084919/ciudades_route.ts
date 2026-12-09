import { NextResponse } from "next/server";

const UPSTREAM =
  "https://countriesnow.space/api/v0.1/countries/cities";

export async function POST(request: Request) {
  let country = "";

  try {
    const body = await request.json();
    country = String(body?.country || "").trim();
  } catch {
    return NextResponse.json(
      { error: "Solicitud inválida." },
      { status: 400 }
    );
  }

  if (!country) {
    return NextResponse.json(
      { error: "El país es obligatorio." },
      { status: 400 }
    );
  }

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 12000);

  try {
    const response = await fetch(UPSTREAM, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({ country }),
      signal: controller.signal,
      cache: "no-store",
    });

    const data = await response.json().catch(() => ({}));

    if (
      !response.ok ||
      data?.error ||
      !Array.isArray(data?.data)
    ) {
      return NextResponse.json(
        {
          error:
            data?.msg ||
            "No se pudieron consultar las ciudades del país seleccionado.",
        },
        { status: 502 }
      );
    }

    return NextResponse.json({
      data: data.data,
    });
  } catch (error) {
    console.error("Error proxy ciudades:", error);

    return NextResponse.json(
      {
        error:
          "No fue posible conectar con el catálogo de ciudades. Puedes escribir la ciudad manualmente.",
      },
      { status: 502 }
    );
  } finally {
    clearTimeout(timeout);
  }
}