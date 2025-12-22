/**
 * Event Detail API Routes
 * GET /api/events/[id] - Get event by ID
 * PATCH /api/events/[id] - Update event
 * DELETE /api/events/[id] - Delete event
 */

import { NextRequest, NextResponse } from 'next/server';
import { mockStore } from '@/mock-server/store';
import { shouldUseMockAPI, proxyToBackend } from '@/lib/api/server-proxy';

interface RouteContext {
  params: Promise<{ id: string }>;
}

export async function GET(request: NextRequest, context: RouteContext) {
  const params = await context.params;

  // Proxy to real backend if not using mock API
  if (!shouldUseMockAPI()) {
    return proxyToBackend(request, `/api/events/${params.id}`);
  }

  // Mock API implementation
  const event = mockStore.getEvent(params.id);

  if (!event) {
    return NextResponse.json(
      {
        error: {
          code: 'NOT_FOUND',
          message: 'Event not found',
        },
      },
      { status: 404 }
    );
  }

  return NextResponse.json(event);
}

export async function PATCH(request: NextRequest, context: RouteContext) {
  const params = await context.params;

  // Proxy to real backend if not using mock API
  if (!shouldUseMockAPI()) {
    return proxyToBackend(request, `/api/events/${params.id}`);
  }

  // Mock API implementation
  try {
    const body = await request.json();
    const event = mockStore.updateEvent(params.id, body);

    if (!event) {
      return NextResponse.json(
        {
          error: {
            code: 'NOT_FOUND',
            message: 'Event not found',
          },
        },
        { status: 404 }
      );
    }

    return NextResponse.json(event);
  } catch (error) {
    console.error('[API] Error updating event:', error);
    return NextResponse.json(
      {
        error: {
          code: 'INTERNAL_ERROR',
          message: 'Failed to update event',
        },
      },
      { status: 500 }
    );
  }
}

export async function DELETE(request: NextRequest, context: RouteContext) {
  const params = await context.params;

  // Proxy to real backend if not using mock API
  if (!shouldUseMockAPI()) {
    return proxyToBackend(request, `/api/events/${params.id}`);
  }

  // Mock API implementation
  const success = mockStore.deleteEvent(params.id);

  if (!success) {
    return NextResponse.json(
      {
        error: {
          code: 'NOT_FOUND',
          message: 'Event not found',
        },
      },
      { status: 404 }
    );
  }

  return NextResponse.json({
    success: true,
    message: 'Event deleted successfully',
  });
}
