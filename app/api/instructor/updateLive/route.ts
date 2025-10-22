import { NextRequest, NextResponse } from 'next/server';
import axiosInstance from '@/api/Instance';

export async function PUT(request: NextRequest) {
  try {
    const body = await request.json();
    
    // Forward the request to the backend API
    const response = await axiosInstance.put('instructor/updateLive', body);
    
    return NextResponse.json(response.data);
  } catch (error) {
    console.error('Error updating live session:', error);
    return NextResponse.json(
      { error: 'Failed to update live session' },
      { status: 500 }
    );
  }
}
