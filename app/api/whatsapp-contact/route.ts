import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

export async function POST(req: Request) {
  try {
    const { name, email, phone, message } = await req.json();

    const dataPath = path.join(process.cwd(), 'app', 'data', 'mydata.json');
    const data = JSON.parse(fs.readFileSync(dataPath, 'utf-8'));
    const whatsappPhoneNumber = data.Contact.Phone.split('/')[0].trim().replace(/\s/g, '');

    const whatsappMessage = `Name: ${name}\nEmail: ${email}\nPhone: ${phone}\nMessage: ${message}`;
    const whatsappUrl = `https://wa.me/${whatsappPhoneNumber}?text=${encodeURIComponent(whatsappMessage)}`;

    return NextResponse.json({ whatsappUrl });
  } catch (error) {
    console.error('Error generating WhatsApp URL:', error);
    return NextResponse.json(
      { error: 'Internal Server Error' },
      { status: 500 }
    );
  }
}

