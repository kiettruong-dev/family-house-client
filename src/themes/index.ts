import type { ThemeConfig } from "antd";

export const theme: ThemeConfig = {
  token: {
    fontSize: 16,
  },
  components: {
    Typography: {
      titleMarginBottom: "0px",
      titleMarginTop: "0px",
    },
    Layout: {
      siderBg: "#ffffff",
      headerPadding: "20px",
    },
    Menu: {
      lineWidth: 0
    }
  },
};
