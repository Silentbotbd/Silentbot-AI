// A toolCallId alone cannot authorize a workflow approval.
// Do not resume an arbitrary booking hook from a public request body.
export function POST() {
  return Response.json({ error: "Unverified booking approval workflow is disabled." }, { status: 410 });
}
