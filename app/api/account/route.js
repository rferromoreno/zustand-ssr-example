import { NextResponse } from "next/server";

export async function GET() {
  const data = {
    username: "myUser123",
    credits: Math.floor(Math.random() * 1000),
  };

  return NextResponse.json(data);
}