import { NextResponse } from 'next/server';

/**
 * Background removal API endpoint
 *
 * Options:
 * 1. Remove.bg API (recommended for production)
 * 2. Local processing with @imgly/background-removal (free, but slower)
 *
 * This implementation uses Remove.bg API
 */

export async function POST(request: Request) {
    try {
        const formData = await request.formData();
        const file = formData.get('image') as File;

        if (!file) {
            return NextResponse.json({ error: 'No image provided' }, { status: 400 });
        }

        // Convert file to buffer
        const arrayBuffer = await file.arrayBuffer();
        const buffer = Buffer.from(arrayBuffer);

        // Option 1: Using Remove.bg API
        if (process.env.REMOVE_BG_API_KEY) {
            return await removeBackgroundWithRemoveBg(buffer);
        }

        // Option 2: Using @imgly/background-removal (free, client-side preferred)
        // For now, return error if no API key
        return NextResponse.json({
            error: 'Background removal not configured. Please add REMOVE_BG_API_KEY to environment variables or use client-side processing.',
            useClientSide: true
        }, { status: 500 });

    } catch (error: any) {
        console.error('Background removal error:', error);
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}

async function removeBackgroundWithRemoveBg(imageBuffer: Buffer) {
    const apiKey = process.env.REMOVE_BG_API_KEY;

    if (!apiKey) {
        return NextResponse.json({ error: 'Remove.bg API key not configured' }, { status: 500 });
    }

    try {
        const formData = new FormData();
        const blob = new Blob([new Uint8Array(imageBuffer)]);
        formData.append('image_file', blob);
        formData.append('size', 'auto');

        const response = await fetch('https://api.remove.bg/v1.0/removebg', {
            method: 'POST',
            headers: {
                'X-Api-Key': apiKey,
            },
            body: formData,
        });

        if (!response.ok) {
            const error = await response.json();
            throw new Error(error.errors?.[0]?.title || 'Failed to remove background');
        }

        const resultBuffer = await response.arrayBuffer();

        // Convert to base64 for easy client-side handling
        const base64 = Buffer.from(resultBuffer).toString('base64');

        return NextResponse.json({
            success: true,
            image: `data:image/png;base64,${base64}`,
            creditsRemaining: response.headers.get('X-Credits-Remaining')
        });
    } catch (error: any) {
        console.error('Remove.bg error:', error);
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}
