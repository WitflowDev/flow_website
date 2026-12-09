import { buildLlmsFullDocument } from '@/lib/llmsFull';

export const revalidate = 300;

export async function GET(): Promise<Response> {
  const body = await buildLlmsFullDocument();
  return new Response(body, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
    },
  });
}
