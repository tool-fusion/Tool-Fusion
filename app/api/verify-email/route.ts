import { NextResponse } from "next/server";
import { prisma } from "../../../lib/prisma";

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const token = searchParams.get("token");

    if (!token) {
      return NextResponse.redirect(`${process.env.APP_URL}/login?verified=invalid`);
    }

    const user = await prisma.user.findFirst({
      where: {
        emailVerificationToken: token,
      },
    });

    if (!user) {
      return NextResponse.redirect(`${process.env.APP_URL}/login?verified=invalid`);
    }

    if (
      !user.emailVerificationExpires ||
      user.emailVerificationExpires.getTime() < Date.now()
    ) {
      return NextResponse.redirect(`${process.env.APP_URL}/login?verified=expired`);
    }

    await prisma.user.update({
      where: { id: user.id },
      data: {
        emailVerified: true,
        emailVerificationToken: null,
        emailVerificationExpires: null,
      },
    });

    return NextResponse.redirect(`${process.env.APP_URL}/login?verified=success`);
  } catch {
    return NextResponse.redirect(`${process.env.APP_URL}/login?verified=invalid`);
  }
}