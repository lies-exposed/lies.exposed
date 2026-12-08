const DEFAULT_AGENT_API_URL = "http://agent.prod.svc.cluster.local/v1";

/**
 * Base URL of the agent chat backend the admin proxy forwards to. Overridable
 * per deployment through AGENT_API_URL so the proxy can point at a different
 * agent backend without a schema change.
 */
export const agentApiUrl = (): string =>
  process.env.AGENT_API_URL ?? DEFAULT_AGENT_API_URL;
