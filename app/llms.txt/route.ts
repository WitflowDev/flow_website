import { buildLlmsIndex } from '@/lib/llmsIndex';

export const revalidate = 300;

export async function GET(): Promise<Response> {
  return new Response(buildLlmsIndex(), {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
    },
  });
}
