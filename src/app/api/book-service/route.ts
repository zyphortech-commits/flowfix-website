import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  try {
    const body = await req.json();

    // Basic validation
    if (!body.name || !body.phone || !body.service) {
      return NextResponse.json(
        { success: false, error: 'Missing required fields' },
        { status: 400 }
      );
    }

    // In a real application, you'd save this to a database (like Supabase, Prisma/Postgres, or Firebase)
    // or send an email notification using Resend/SendGrid.
    // For this deployable version without extra dependencies, we will just log it.

    console.log('=== NEW SERVICE BOOKING REQUEST ===');
    console.log(`Name:     ${body.name}`);
    console.log(`Phone:    ${body.phone}`);
    console.log(`Service:  ${body.service}`);
    console.log(`Property: ${body.propertyType}`);
    console.log(`Timing:   ${body.preferredTime}`);
    if (body.message) {
      console.log(`Message:  ${body.message}`);
    }
    console.log('===================================');

    // Simulate slight network delay
    await new Promise((resolve) => setTimeout(resolve, 1000));

    return NextResponse.json({
      success: true,
      message: 'Booking request received successfully',
    });

  } catch (error) {
    console.error('API Error:', error);
    return NextResponse.json(
      { success: false, error: 'Internal Server Error' },
      { status: 500 }
    );
  }
}
