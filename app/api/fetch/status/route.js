import { NextResponse } from 'next/server';

let isFetching = false;
let lastFetchResult = null;

export async function GET() {
  return NextResponse.json({ success: true, isFetching, lastFetch: lastFetchResult });
}
