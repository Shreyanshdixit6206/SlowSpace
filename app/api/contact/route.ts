import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    
    // Server-side validation
    if (!body.email || !body.name) {
      return NextResponse.json(
        { error: 'Email and Name are required.' },
        { status: 400 }
      );
    }

    // In a real application, connect to DB/CRM or Resend here.
    console.log("New Lead Captured:", body);

    return NextResponse.json(
      { success: true, message: 'Message sent successfully.' },
      { status: 200 }
    );
    
  } catch (error) {
    return NextResponse.json(
      { error: 'Internal server error.' },
      { status: 500 }
    );
  }
}
