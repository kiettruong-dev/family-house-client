import { LAYOUT_CONSTANTS } from "../constants";

export const layoutStyle = {
  overflowX: "clip" as const,
  width: "100%",
  maxWidth: "100%",
};
export const siderStyle: React.CSSProperties = {
  lineHeight: "120px",
  color: "#000",
  position: "sticky",
  top: 0,
  height: "100vh",
};

export const wrapperStyle: React.CSSProperties = {
  padding: 16,
};
export const headerStyle: React.CSSProperties = {
  height: LAYOUT_CONSTANTS.HEADER_HEIGHT,
  borderRadius: 12,
};
export const contentStyle: React.CSSProperties = {
  minHeight: `calc(100vh - ${LAYOUT_CONSTANTS.HEADER_HEIGHT + 32}px)`,
  background: "#1C1C1C",
  margin: "0 16px",
  borderRadius: 12,
  padding: 20
};
