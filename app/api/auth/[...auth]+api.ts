import { auth } from '@/lib/auth';
import { ensureMongoConnected } from '@/lib/db';

const handler = async (request: Request) => {
  try {
    await ensureMongoConnected();
    return auth.handler(request);
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Unknown database error';
    return Response.json(
      {
        error: 'Database connection failed',
        message,
      },
      { status: 503 }
    );
  }
};

export { handler as GET, handler as POST };
