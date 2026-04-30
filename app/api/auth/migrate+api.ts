export async function POST() {
  return Response.json({
    message:
      'MongoDB adapter does not require Better Auth SQL migrations. Ensure MONGODB_URI is configured and start using auth endpoints.',
  });
}
