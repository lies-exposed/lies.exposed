import type React from "react";
import { useCallback, useEffect, useRef, useState } from "react";
import {
  Box,
  Chip,
  CircularProgress,
  Divider,
  Popover,
  Typography,
} from "../mui/index.js";

export type ToolSource = "mcp" | "hub" | "builtin";

export interface ToolInfo {
  name: string;
  description: string;
  source: ToolSource;
}

interface ToolsData {
  tools: ToolInfo[];
  count: number;
  mcpDegraded: boolean;
}

interface ToolsPanelProps {
  /** Base URL of the tools listing endpoint (admin proxy by default) */
  toolsUrl?: string;
  /** Agent type to list tools for; omitted = the default ("auto") set */
  agent?: string | null;
  /** Function to get the auth token for authenticated requests */
  getAuthToken?: () => string | null;
  /**
   * How often (ms) to re-fetch the tool list in the background, so tools
   * added/removed by the agent (e.g. after an MCP re-handshake) show up
   * without a page reload. `0` disables polling. The list is also re-fetched
   * when the popover opens.
   */
  refreshIntervalMs?: number;
}

const DEFAULT_REFRESH_INTERVAL_MS = 5 * 60 * 1000;

const SOURCE_ORDER: ToolSource[] = ["mcp", "hub", "builtin"];

const SOURCE_LABELS: Record<ToolSource, string> = {
  mcp: "MCP tools",
  hub: "Hub tools",
  builtin: "Built-in tools",
};

const groupBySource = (tools: ToolInfo[]): [ToolSource, ToolInfo[]][] =>
  SOURCE_ORDER.map((source): [ToolSource, ToolInfo[]] => [
    source,
    tools.filter((t) => (t.source ?? "builtin") === source),
  ]).filter(([, list]) => list.length > 0);

/**
 * ToolsPanel Component
 *
 * Compact chat-header control listing every tool the agent has available,
 * grouped by source (MCP / Hub / Built-in). Fetches from the admin proxy
 * (/api/proxy/agent/tools) the same way ProviderSelector does: initial load,
 * then periodic background refresh. Flags the list when the MCP source is
 * degraded (agent serving without MCP tools).
 */
export const ToolsPanel: React.FC<ToolsPanelProps> = ({
  toolsUrl = "/api/proxy/agent/tools",
  agent,
  getAuthToken,
  refreshIntervalMs = DEFAULT_REFRESH_INTERVAL_MS,
}) => {
  const [data, setData] = useState<ToolsData | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null);

  // Bumped on unmount / URL+agent change so in-flight responses are ignored
  const generationRef = useRef(0);

  /**
   * Fetch the tool list. The initial load shows a spinner and surfaces errors;
   * background refreshes keep the current list on failure.
   */
  const loadTools = useCallback(
    async (background: boolean) => {
      const generation = generationRef.current;
      const stale = () => generation !== generationRef.current;
      if (!background) {
        setIsLoading(true);
        setError(null);
      }
      try {
        const headers: HeadersInit = {};
        const authToken = getAuthToken?.();
        if (authToken) {
          headers.Authorization = authToken;
        }
        const url = agent
          ? `${toolsUrl}?agent=${encodeURIComponent(agent)}`
          : toolsUrl;
        const response = await fetch(url, { headers });
        if (stale()) return;
        if (!response.ok) {
          throw new Error(`Failed to fetch tools: ${response.status}`);
        }
        const rawData = await response.json();
        if (stale()) return;

        // Handle both response formats:
        // 1. Direct format: { tools: [...], count, mcpDegraded }
        // 2. Wrapped format: { body: { data: {...} } } / { data: {...} }
        const payload = rawData.body?.data ?? rawData.data ?? rawData;
        const list: ToolInfo[] = payload.tools ?? [];
        setData({
          tools: list,
          count: payload.count ?? list.length,
          mcpDegraded: Boolean(payload.mcpDegraded),
        });
        if (background) setError(null);
      } catch (err) {
        if (stale() || background) return;
        setError(err instanceof Error ? err.message : "Failed to load tools");
      } finally {
        if (!stale() && !background) {
          setIsLoading(false);
        }
      }
    },
    [toolsUrl, agent, getAuthToken],
  );

  // Initial load (and on agent/URL change), then periodic background refresh
  useEffect(() => {
    generationRef.current += 1;
    void loadTools(false);
    const timer =
      refreshIntervalMs > 0
        ? setInterval(() => void loadTools(true), refreshIntervalMs)
        : undefined;
    return () => {
      generationRef.current += 1;
      if (timer) clearInterval(timer);
    };
  }, [loadTools, refreshIntervalMs]);

  const handleOpen = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
    // Re-fetch when the panel opens so a stale list never surprises the user
    void loadTools(true);
  };

  const handleClose = () => setAnchorEl(null);

  if (isLoading && !data) {
    return (
      <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
        <CircularProgress size={10} sx={{ color: "inherit" }} />
        <Typography
          variant="caption"
          sx={{ fontSize: "0.65rem", color: "inherit", opacity: 0.8 }}
        >
          Loading tools...
        </Typography>
      </Box>
    );
  }

  const grouped = data ? groupBySource(data.tools) : [];

  return (
    <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
      <Chip
        size="small"
        label={data ? `Tools · ${data.count}` : "Tools"}
        onClick={handleOpen}
        title={
          error ??
          (data
            ? "Show the tools available to the agent"
            : "Loading the agent tools")
        }
        aria-label={
          data
            ? `Show the ${data.count} tools available to the agent`
            : "Loading the agent tools"
        }
        sx={{
          backgroundColor: "rgba(255,255,255,0.14)",
          color: "inherit",
          fontSize: "0.65rem",
          height: 20,
          cursor: "pointer",
          "&:hover": { backgroundColor: "rgba(255,255,255,0.22)" },
        }}
      />
      {data?.mcpDegraded && (
        <Chip
          size="small"
          color="warning"
          label="MCP degraded"
          title="The MCP tool source is unavailable — the agent is serving without MCP tools and will retry"
          sx={{ fontSize: "0.65rem", height: 20 }}
        />
      )}
      <Popover
        open={Boolean(anchorEl)}
        anchorEl={anchorEl}
        onClose={handleClose}
        anchorOrigin={{ vertical: "bottom", horizontal: "left" }}
        transformOrigin={{ vertical: "top", horizontal: "left" }}
        PaperProps={{
          sx: { maxHeight: 400, maxWidth: 420, p: 1.5, mt: 0.5 },
        }}
      >
        {error && !data && (
          <Typography variant="caption" sx={{ color: "error.main" }}>
            {error}
          </Typography>
        )}
        {data && grouped.length === 0 && (
          <Typography variant="caption" sx={{ opacity: 0.7 }}>
            No tools bound to this agent
          </Typography>
        )}
        {grouped.map(([source, tools], index) => (
          <Box key={source}>
            {index > 0 && <Divider sx={{ my: 1 }} />}
            <Typography
              variant="overline"
              sx={{ fontSize: "0.65rem", opacity: 0.7, letterSpacing: 1 }}
            >
              {SOURCE_LABELS[source]} ({tools.length})
            </Typography>
            <Box component="ul" sx={{ listStyle: "none", p: 0, m: 0, pl: 0.5 }}>
              {tools.map((tool) => (
                <Box
                  component="li"
                  key={`${source}-${tool.name}`}
                  sx={{ py: 0.25 }}
                >
                  <Typography
                    variant="body2"
                    sx={{ fontSize: "0.75rem", fontWeight: 600 }}
                  >
                    {tool.name}
                  </Typography>
                  {tool.description && (
                    <Typography
                      variant="caption"
                      sx={{
                        fontSize: "0.65rem",
                        opacity: 0.75,
                        display: "block",
                      }}
                    >
                      {tool.description}
                    </Typography>
                  )}
                </Box>
              ))}
            </Box>
          </Box>
        ))}
      </Popover>
    </Box>
  );
};
