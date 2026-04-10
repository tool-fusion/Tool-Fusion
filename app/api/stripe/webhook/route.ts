import { headers } from "next/headers";
import { NextResponse } from "next/server";
import type Stripe from "stripe";
import { stripe } from "../../../../lib/stripe";
import { prisma } from "../../../../lib/prisma";

export async function POST(req: Request) {
  console.log("🔥 WEBHOOK HIT");
  const body = await req.text();
  const signature = (await headers()).get("stripe-signature");

  if (!signature) {
    return new NextResponse("Missing signature", { status: 400 });
  }

  let event: Stripe.Event;

  try {
    event = stripe.webhooks.constructEvent(
      body,
      signature,
      process.env.STRIPE_WEBHOOK_SECRET!
    );
  } catch (error) {
    return new NextResponse("Invalid signature", { status: 400 });
  }

  try {
    if (event.type === "checkout.session.completed") {
      console.log("💰 PAYMENT SUCCESS");
      const session = event.data.object as Stripe.Checkout.Session;

      const customerId =
        typeof session.customer === "string" ? session.customer : null;

      const subscriptionId =
        typeof session.subscription === "string" ? session.subscription : null;

      const userId = session.metadata?.userId || null;
      const plan = session.metadata?.plan || "FREE";

      if (userId) {
        await prisma.user.update({
          where: { id: userId },
          data: {
            stripeCustomerId: customerId || undefined,
            stripeSubscriptionId: subscriptionId || undefined,
            plan,
            subscriptionStatus: "active",
          },
        });
      }
    }

    if (event.type === "customer.subscription.updated") {
  const subscription = event.data.object as Stripe.Subscription;

  const customerId =
    typeof subscription.customer === "string"
      ? subscription.customer
      : null;

  const priceId = subscription.items.data[0]?.price.id;

  let plan = "FREE";

  if (priceId === process.env.STRIPE_PRICE_ID_TEAM) {
    plan = "TEAM";
  } else if (priceId === process.env.STRIPE_PRICE_ID_PRO) {
    plan = "PRO";
  }

  if (customerId) {
    await prisma.user.updateMany({
      where: { stripeCustomerId: customerId },
      data: {
        stripeSubscriptionId: subscription.id,
        subscriptionStatus: subscription.status,
        plan,
      },
    });
  }
}

    if (event.type === "customer.subscription.deleted") {
      const subscription = event.data.object as Stripe.Subscription;

      const customerId =
        typeof subscription.customer === "string"
          ? subscription.customer
          : null;

      if (customerId) {
        await prisma.user.updateMany({
          where: { stripeCustomerId: customerId },
          data: {
            plan: "FREE",
            subscriptionStatus: "canceled",
            stripeSubscriptionId: null,
          },
        });
      }
    }

    return NextResponse.json({ received: true });
  } catch (error) {
    return new NextResponse("Webhook handler failed", { status: 500 });
  }
}