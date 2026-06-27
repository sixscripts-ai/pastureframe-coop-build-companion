import { neon } from "@neondatabase/serverless";
import {
  ProjectState,
  createDefaultProjectState,
  mergeProjectState,
} from "../state/projectState";

type HeadersLike = Record<string, string | string[] | undefined>;

type ServiceRequest = {
  method?: string;
  headers: HeadersLike;
  body?: unknown;
};

type ServiceResult = {
  status: number;
  json: Record<string, unknown>;
};

type ProjectStateRow = {
  project_slug: string;
  state: unknown;
  version: string;
  updated_at: string | Date;
};

let cachedSql: ReturnType<typeof neon> | null = null;

function getSql() {
  const databaseUrl = process.env.DATABASE_URL;

  if (!databaseUrl) {
    throw new Error("DATABASE_URL is not configured.");
  }

  if (!cachedSql) {
    cachedSql = neon(databaseUrl);
  }

  return cachedSql;
}

function getProjectSlug() {
  return process.env.PROJECT_SLUG || "mobile-chicken-coop-10x10";
}

function getHeader(headers: HeadersLike, name: string) {
  const lowerName = name.toLowerCase();
  const value = headers[name] ?? headers[lowerName];

  if (Array.isArray(value)) {
    return value[0] || "";
  }

  return value || "";
}

function requirePasscode(headers: HeadersLike): ServiceResult | null {
  const expected = process.env.INTERNAL_APP_PASSCODE;

  if (!expected) {
    return {
      status: 500,
      json: { ok: false, error: "INTERNAL_APP_PASSCODE is not configured." },
    };
  }

  const provided = getHeader(headers, "x-internal-passcode");

  if (!provided || provided !== expected) {
    return {
      status: 401,
      json: { ok: false, error: "Unauthorized." },
    };
  }

  return null;
}

function toIso(value: string | Date | undefined) {
  if (!value) {
    return new Date().toISOString();
  }

  return value instanceof Date ? value.toISOString() : value;
}

function formatRow(row: ProjectStateRow) {
  return {
    ok: true,
    projectSlug: row.project_slug,
    state: mergeProjectState(row.state),
    version: row.version,
    updatedAt: toIso(row.updated_at),
  };
}

async function getOrCreateProjectState() {
  const sql = getSql();
  const projectSlug = getProjectSlug();

  const existing = (await sql`
    select project_slug, state, version, updated_at
    from project_state
    where project_slug = ${projectSlug}
    limit 1
  `) as ProjectStateRow[];

  if (existing.length > 0) {
    return formatRow(existing[0]);
  }

  const defaultState = createDefaultProjectState();

  const inserted = (await sql`
    insert into project_state (project_slug, state, version)
    values (${projectSlug}, ${JSON.stringify(defaultState)}::jsonb, '1')
    returning project_slug, state, version, updated_at
  `) as ProjectStateRow[];

  return formatRow(inserted[0]);
}

async function saveProjectState(state: ProjectState) {
  const sql = getSql();
  const projectSlug = getProjectSlug();
  const cleanState = mergeProjectState(state);

  const rows = (await sql`
    insert into project_state (project_slug, state, version)
    values (${projectSlug}, ${JSON.stringify(cleanState)}::jsonb, '1')
    on conflict (project_slug)
    do update set
      state = excluded.state,
      version = excluded.version
    returning project_slug, state, version, updated_at
  `) as ProjectStateRow[];

  return formatRow(rows[0]);
}

function extractStateFromBody(body: unknown) {
  if (!body || typeof body !== "object") {
    return createDefaultProjectState();
  }

  const maybeBody = body as { state?: unknown; action?: unknown };

  if (maybeBody.action === "reset") {
    return createDefaultProjectState();
  }

  return mergeProjectState(maybeBody.state ?? body);
}

export async function handleProjectStateRequest(req: ServiceRequest): Promise<ServiceResult> {
  const method = (req.method || "GET").toUpperCase();
  const authError = requirePasscode(req.headers);

  if (authError) {
    return authError;
  }

  try {
    if (method === "GET") {
      return { status: 200, json: await getOrCreateProjectState() };
    }

    if (method === "PUT" || method === "POST") {
      return { status: 200, json: await saveProjectState(extractStateFromBody(req.body)) };
    }

    return { status: 405, json: { ok: false, error: "Method not allowed." } };
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown server error.";
    return { status: 500, json: { ok: false, error: message } };
  }
}
