import { handleProjectStateRequest } from "../src/server/projectStateService";

export default async function handler(req: any, res: any) {
  const result = await handleProjectStateRequest({
    method: req.method,
    headers: req.headers,
    body: req.body,
  });

  res.status(result.status).json(result.json);
}
