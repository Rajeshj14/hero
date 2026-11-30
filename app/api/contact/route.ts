import { getCloudflareContext } from "@opennextjs/cloudflare";

type ContactPayload = { name?: unknown; email?: unknown; project?: unknown };

const validText = (value: unknown, maxLength: number): value is string =>
  typeof value === "string" && value.trim().length > 0 && value.trim().length <= maxLength;

export async function POST(request: Request) {
  let payload: ContactPayload;
  try {
    payload = await request.json();
  } catch {
    return Response.json({ error: "Invalid request body." }, { status: 400 });
  }

  const { name, email, project } = payload;
  if (!validText(name, 100) || !validText(project, 120) || !validText(email, 254) || !/^\S+@\S+\.\S+$/.test(email.trim())) {
    return Response.json({ error: "Please provide a valid name, email, and project type." }, { status: 400 });
  }

  try {
    const { env } = getCloudflareContext();
    const database = env.DB as D1Database;
    await database.prepare("INSERT INTO enquiries (name, email, project) VALUES (?, ?, ?)")
      .bind(name.trim(), email.trim().toLowerCase(), project.trim())
      .run();
    return Response.json({ ok: true }, { status: 201 });
  } catch (error) {
    console.error("Contact API failed", error);
    return Response.json({ error: "Unable to save enquiry." }, { status: 500 });
  }
}
