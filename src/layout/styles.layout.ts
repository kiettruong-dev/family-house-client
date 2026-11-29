import { theme } from "antd";
import { LAYOUT_CONSTANTS } from "../constants";
import { theme as appTheme } from "../themes";

export const layoutStyle = {
  overflowX: "clip" as const,
  width: "100%",
  maxWidth: "100%",
};
export const siderStyle: React.CSSProperties = {
  lineHeight: "120px",
  color: "#000",
  backgroundColor: "#fff",
  position: "sticky",
  top: 0,
  height: "100vh",
};

// Không dùng được theme.useToken() (hook) ngoài component → lấy token tĩnh theo theme của app
const token = theme.getDesignToken(appTheme);
export const wrapperStyle: React.CSSProperties = {
  padding: 16,
  backgroundColor: token.colorBgLayout,
};
export const headerStyle: React.CSSProperties = {
  height: LAYOUT_CONSTANTS.HEADER_HEIGHT,
  paddingInline: 48,
  backgroundColor: "#fff",
  borderRadius: 12,
};
export const contentStyle: React.CSSProperties = {
    minHeight: `calc(100vh - ${LAYOUT_CONSTANTS.HEADER_HEIGHT + 32}px)`,
    background: '#fff',
    margin: "0 16px",
    borderRadius: 12
  };