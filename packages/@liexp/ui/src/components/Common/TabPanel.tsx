import type * as React from "react";

export const TabPanel: React.FC<
  React.PropsWithChildren<{
    index: number;
    value: number;
    className?: string;
  }>
> = (props) => {
  const { children, value, index, ...other } = props;

  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`simple-tabpanel-${index}`}
      aria-labelledby={`simple-tab-${index}`}
      {...other}
    >
      {value === index ? children : null}
    </div>
  );
};

export function a11yProps(index: number): {
  id: string;
  "aria-controls": string;
} {
  // Ids match TabPanel (`simple-tab-${index}` / `simple-tabpanel-${index}`)
  // so tab → tabpanel wiring resolves for both the MUI Tabs path and the
  // pill EventsTabs renderer (phase 8 follow-up).
  return {
    id: `simple-tab-${index}`,
    "aria-controls": `simple-tabpanel-${index}`,
  };
}
