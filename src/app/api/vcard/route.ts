import { NextResponse } from "next/server";
import { cardConfig } from "@/data/card";

/**
 * GET /api/vcard
 * Devuelve una vCard 3.0 (.vcf) para guardar el contacto de Roberto.
 */
export async function GET() {
  const v = cardConfig.vcard;
  const vcard = [
    "BEGIN:VCARD",
    "VERSION:3.0",
    `N:${cardConfig.lastName};${cardConfig.firstName};;;`,
    `FN:${v.fn}`,
    `ORG:${v.org}`,
    `TITLE:${v.role}`,
    `TEL;TYPE=CELL,VOICE:${v.tel}`,
    `EMAIL;TYPE=INTERNET:${v.email}`,
    `URL:${v.url}`,
    `ADR;TYPE=WORK:${v.adr}`,
    `NOTE:${v.note}`,
    "CATEGORIES:Periodista,Comunicación,Medios",
    `REV:${new Date().toISOString()}`,
    "END:VCARD",
  ].join("\r\n");

  return new NextResponse(vcard, {
    headers: {
      "Content-Type": "text/vcard; charset=utf-8",
      "Content-Disposition": 'attachment; filename="roberto-espinoza.vcf"',
      "Cache-Control": "public, max-age=3600",
    },
  });
}
