import SEO from "@liexp/ui/lib/components/SEO.js";
import { HomePage } from "@liexp/ui/lib/components/home/index.js";
import type * as React from "react";
import { type RouteProps as RouteComponentProps } from "react-router";
import { useNavigateToResource } from "../utils/location.utils.js";

/**
 * Home page (HOM-1957): composes the design-spec v3 sections via HomePage.
 * SiteHeader/Footer are the existing global components (App.tsx wraps all
 * routes with them), so only the content sections are composed here.
 */
const IndexPage: React.FC<RouteComponentProps> = () => {
  const navigateTo = useNavigateToResource();

  return (
    <>
      <SEO title="lies.exposed" urlPath="/" />
      <HomePage
        onKeywordClick={(k) => {
          navigateTo.keywords({ id: k.id });
        }}
        onActorClick={(a) => {
          navigateTo.actors({ id: a.id }, { tab: 0 });
        }}
        onGroupClick={(g) => {
          navigateTo.groups({ id: g.id }, { tab: 0 });
        }}
        onStoryClick={(s) => {
          navigateTo.stories({ path: s.path });
        }}
        onEventClick={(e) => {
          navigateTo.events({ id: e.id });
        }}
        onMediaClick={(m) => {
          navigateTo.media({ id: m.id });
        }}
      />
    </>
  );
};

export default IndexPage;
