import { NextResponse } from 'next/server';
import { dizzyReference } from '@/lib/dizzyReference';

const headers = {
  'Content-Type': 'text/plain; charset=utf-8',
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, OPTIONS',
};

export async function GET() {
  return new NextResponse(dizzyReference, { headers });
}

export async function OPTIONS() {
  return new NextResponse(null, { status: 204, headers });
}
