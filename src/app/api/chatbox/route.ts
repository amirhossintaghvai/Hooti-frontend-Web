import { NextResponse } from "next/server";

interface ChatboxWebhookRequest {
  "نوع درخواست": "مسیج";
  "یوزر": string;
  "مسیج آیدی": string;
  "متن": string;
  "تایم": string;
}

interface ChatboxWebhookResponse {
  "نوع درخواست"?: "out chatbox" | string;
  "یوزر"?: string;
  "متن"?: string;
  "تایم"?: string;
}

const webhookUrl = process.env.CHATBOX_WEBHOOK_URL;

export async function POST(request: Request) {
  if (!webhookUrl) {
    return NextResponse.json(
      { error: "CHATBOX_WEBHOOK_URL is not configured." },
      { status: 500 }
    );
  }

  const payload = (await request.json()) as ChatboxWebhookRequest;

  const webhookResponse = await fetch(webhookUrl, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });

  if (!webhookResponse.ok) {
    return NextResponse.json(
      { error: "Webhook request failed." },
      { status: webhookResponse.status }
    );
  }

  const data = (await webhookResponse.json()) as ChatboxWebhookResponse;

  return NextResponse.json(data);
}
