export function POST() {
  return Response.json({ error: "Article chat has been retired." }, { status: 410 });
}
