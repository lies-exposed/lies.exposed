import { type ResourceContext } from "@liexp/io/lib/http/Chat.js";
import {
  useRecordContext,
  useResourceContext,
} from "@liexp/ui/lib/components/admin/react-admin.js";
import { useMemo } from "react";
import { useLocation } from "react-router";

/** The resource and record the user is looking at, from react-admin or the URL */
export const useChatPageContext = (): ResourceContext | undefined => {
  const location = useLocation();
  const hookResource = useResourceContext();
  const hookRecord = useRecordContext();

  return useMemo(() => {
    const pathParts = location.pathname.split("/").filter(Boolean);
    const resource = hookResource ?? pathParts[0];
    if (!resource) return undefined;

    const recordId = hookResource
      ? hookRecord?.id
        ? String(hookRecord.id)
        : null
      : pathParts.length > 1 && !["create", "show"].includes(pathParts[1])
        ? pathParts[1]
        : null;

    const action = pathParts.includes("create")
      ? "create"
      : pathParts.includes("show")
        ? "show"
        : recordId
          ? "edit"
          : "list";

    return { resource, recordId, action };
  }, [hookResource, hookRecord, location.pathname]);
};
