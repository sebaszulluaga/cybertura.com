import { NextRequest, NextResponse } from "next/server";
import { isPackageId } from "@/lib/packages";

type TelegramOrderBody = {
  name: string;
  email: string;
  country?: string;
  packageId: string;
  description: string;
};

function formatDateTime(date: Date) {
  return new Intl.DateTimeFormat("es-ES", {
    dateStyle: "medium",
    timeStyle: "medium",
    timeZone: "UTC",
  }).format(date);
}

function buildMessage(body: TelegramOrderBody, receivedAt: Date) {
  return [
    "Nueva solicitud CYBERTURA",
    "",
    `Nombre: ${body.name}`,
    `Email: ${body.email}`,
    `País: ${body.country || "No especificado"}`,
    `Paquete seleccionado: ${body.packageId}`,
    "",
    "Descripción del cliente:",
    body.description,
    "",
    `Fecha/hora UTC: ${formatDateTime(receivedAt)}`,
  ].join("\n");
}

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as TelegramOrderBody;

    const requiredFields = [
      Boolean(body.name?.trim()),
      Boolean(body.email?.trim()),
      isPackageId(body.packageId),
      Boolean(body.description?.trim()),
    ];

    if (!requiredFields.every(Boolean)) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 },
      );
    }

    const token = process.env.TELEGRAM_BOT_TOKEN;
    const chatId = process.env.TELEGRAM_CHAT_ID || "@zurzulu";

    if (!token) {
      return NextResponse.json(
        { error: "TELEGRAM_BOT_TOKEN is not configured" },
        { status: 500 },
      );
    }

    const receivedAt = new Date();
    const response = await fetch(
      `https://api.telegram.org/bot${token}/sendMessage`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          chat_id: chatId,
          text: buildMessage(
            {
              name: body.name.trim(),
              email: body.email.trim(),
              country: body.country?.trim(),
              packageId: body.packageId,
              description: body.description.trim(),
            },
            receivedAt,
          ),
        }),
      },
    );

    const telegramBody = (await response.json()) as { ok?: boolean; description?: string };

    if (!response.ok || !telegramBody.ok) {
      return NextResponse.json(
        {
          error: "Telegram notification failed",
          description: telegramBody.description,
        },
        { status: 502 },
      );
    }

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json(
      { error: "Invalid request" },
      { status: 400 },
    );
  }
}
