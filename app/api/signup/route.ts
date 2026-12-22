// Historical tutorial workflow is not the authenticated registration flow.
// Keep the path and history; do not accept an unauthenticated email as authorization.
export function POST() {
  return Response.json({ error: "Tutorial signup workflow is disabled." }, { status: 410 });
}
