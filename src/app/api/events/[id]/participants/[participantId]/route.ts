/**
 * Participant Detail API Routes
 * PATCH /api/events/[id]/participants/[participantId] - Update participant
 * DELETE /api/events/[id]/participants/[participantId] - Remove participant
 */

import { NextRequest, NextResponse } from 'next/server';
import { mockStore } from '@/mock-server/store';
import { shouldUseMockAPI, proxyToBackend } from '@/lib/api/server-proxy';

interface RouteContext {
  params: Promise<{ id: string; participantId: string }>;
}

export async function PATCH(request: NextRequest, context: RouteContext) {
  const params = await context.params;

  // Proxy to real backend if not using mock API
  if (!shouldUseMockAPI()) {
    return proxyToBackend(request, `/api/events/${params.id}/participants/${params.participantId}`);
  }

  // Mock API implementation
  try {
    const body = await request.json();
    const participant = await mockStore.updateParticipant(params.id, params.participantId, body);

    if (!participant) {
      return NextResponse.json(
        {
          error: {
            code: 'NOT_FOUND',
            message: 'Participant not found',
          },
        },
        { status: 404 }
      );
    }

    return NextResponse.json(participant);
  } catch (error) {
    console.error('[API] Error updating participant:', error);
    return NextResponse.json(
      {
        error: {
          code: 'INTERNAL_ERROR',
          message: 'Failed to update participant',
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
    return proxyToBackend(request, `/api/events/${params.id}/participants/${params.participantId}`);
  }

  // Mock API implementation
  const success = mockStore.removeParticipant(params.id, params.participantId);

  if (!success) {
    return NextResponse.json(
      {
        error: {
          code: 'NOT_FOUND',
          message: 'Participant not found',
        },
      },
      { status: 404 }
    );
  }

  return NextResponse.json({
    success: true,
    message: 'Participant removed successfully',
  });
}
