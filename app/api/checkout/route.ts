import { NextResponse } from "next/server";
import { prisma } from "../../../lib/prisma";
import { getCurrentUserFromCookie } from "../../../lib/auth";
import { stripe } from "../../../lib/stripe";

const PRICE_IDS: Record<string, string> = {
  PRO: process.env.STRIPE_PRICE_ID_PRO!,
  TEAM: process.env.STRIPE_PRICE_ID_TEAM!,
};

export async function POST(req: Request) {
  try {
    const user = await getCurrentUserFromCookie();

    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { plan } = await req.json();
    const priceId = PRICE_IDS[plan];

    if (!priceId) {
      return NextResponse.json({ error: "Invalid plan" }, { status: 400 });
    }

    const dbUser = await prisma.user.findUnique({
      where: { id: user.id },
    });

    if (!dbUser) {
      return NextResponse.json({ error: "User not found" }, { status: 404 });
    }

    let customerId = dbUser.stripeCustomerId || null;

    if (!customerId) {
      const customer = await stripe.customers.create({
        email: dbUser.email,
        name: `${dbUser.firstName} ${dbUser.lastName}`,
        metadata: {
          userId: dbUser.id,
        },
      });

      customerId = customer.id;

      await prisma.user.update({
        where: { id: dbUser.id },
        data: {
          stripeCustomerId: customerId,
        },
      });
    }

    const session = await stripe.checkout.sessions.create({
      mode: "subscription",
      customer: customerId,
      line_items: [
        {
          price: priceId,
          quantity: 1,
        },
      ],
      success_url: `${process.env.APP_URL}/dashboard?checkout=success`,
      cancel_url: `${process.env.APP_URL}/pricing?checkout=cancelled`,
      metadata: {
        userId: dbUser.id,
        plan,
      },
    });

    return NextResponse.json({ url: session.url });
  } catch (error) {
  console.error("CHECKOUT ERROR:", error);

  return NextResponse.json(
    {
      error: "Failed to create checkout session",
      details: error instanceof Error ? error.message : "Unknown error",
    },
    { status: 500 }
  );
}
}