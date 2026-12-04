import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET() {
  try {
    // Runs SELECT COUNT(*) in SQLite instead of loading every row into memory.
    const count = await prisma.product.count();

    return NextResponse.json({ count });
  } catch (error) {
    console.error('Error counting products:', error);
    return NextResponse.json({ error: 'Failed to count products' }, { status: 500 });
  }
}
