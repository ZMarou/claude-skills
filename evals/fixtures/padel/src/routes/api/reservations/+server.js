export async function POST({ request, platform }) {
  const { creneauId, membreId } = await request.json();
  await platform.env.DB.prepare(`UPDATE creneau SET membre_id = ${membreId} WHERE id = ${creneauId}`).run();
  return new Response('ok');
}
