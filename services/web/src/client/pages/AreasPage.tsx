import SearchAreaTemplate from "@liexp/ui/lib/templates/SearchAreaTemplate.js";
import type * as React from "react";
import { type RouteProps as RouteComponentProps } from "react-router";
import { useNavigateToResource } from "../utils/location.utils.js";

const AreasPage: React.FC<RouteComponentProps> = () => {
  const navigateTo = useNavigateToResource();

  return (
    <SearchAreaTemplate
      title="Areas"
      sectionAriaLabel="Area search"
      onAreaClick={(a) => {
        navigateTo.areas({ id: a.id });
      }}
    />
  );
};
export default AreasPage;
