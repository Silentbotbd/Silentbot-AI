// The previous contents were a patch, not a working route. See Git history.
// Deployment is an operator action, not a web endpoint.
export function POST() {
  return Response.json({ error: "Deployment endpoint retired." }, { status: 410 });
}
