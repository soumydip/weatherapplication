import { NextResponse } from 'next/server';

const API_KEY = process.env.OPENWEATHER_API_KEY; 
const API_URL = "https://api.openweathermap.org/data/2.5/weather";

type pincodeType = {
  pincode: string;
}

export async function POST(request: Request) {
  
  try {
    const { pincode }: pincodeType = await request.json();

    if (!pincode) {
      return NextResponse.json({ error: 'Pincode is required' }, { status: 400 });
    }
        const res = await fetch(
      `${API_URL}?zip=${pincode},IN&appid=${API_KEY}&units=metric`
    );

    const data = await res.json(); 

    if (!res.ok) {
      return NextResponse.json(
        { error: data.message || 'Failed to fetch data from OWM' }, 
        { status: res.status }
      );
    }
    
    return NextResponse.json({ data }, { status: 200 });

  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    return NextResponse.json({ error: message || 'Internal Server Error' }, { status: 500 });
  }
}