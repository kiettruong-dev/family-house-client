import type { ThemeConfig } from "antd";

export const theme: ThemeConfig = {
  token: {
    fontSize: 16,
    colorText: "#F5F5F5",
    colorTextDescription: "#C4C4C4",
  },
  components: {
    Typography: {
      titleMarginBottom: "0px",
      titleMarginTop: "0px",
    },
    Layout: {
      siderBg: "#1C1C1C",
      headerPadding: "20px",
      bodyBg: "#171717",
      headerBg: "#1C1C1C",
    },
    Menu: {
      lineWidth: 0,
      itemBg: "#1C1C1C",
      itemSelectedColor: "#79B995",
      subMenuItemSelectedColor: "#79B995",
      itemSelectedBg: "#29382F",
      popupBg: "#1C1C1C",
      itemHoverBg: "#8AD9AC",
      itemActiveBg: "#1C1C1C",
    },
    Select: {
      colorText: "#C4C4C4",
      colorTextPlaceholder: "#C4C4C4",
      colorBgElevated: "#1C1C1C",
      clearBg: "#1C1C1C",
      selectorBg: "#1C1C1C",
      hoverBorderColor: "#383838",
      activeBorderColor: "#383838",
      activeOutlineColor: "#383838",
    },
    Divider: {
      colorSplit: "#888888",
      marginLG: 12,
    },
    Button: {
      colorText: "#F5F5F5",
      colorPrimary: "#79B995",
      colorPrimaryHover: "#91CBA9",
      colorPrimaryActive: "#91CBA9",
      colorPrimaryBorder: "#79B995",
      colorPrimaryBorderHover: "#91CBA9",
      colorBgContainer: "#1C1C1C",
    },
    Collapse: {
      headerPadding: "12px 0px",
      borderlessContentPadding: "4px 0px 16px 0px",
    },
    DatePicker: {
    colorBgElevated: "#1C1C1C",
    colorIcon: "#C4C4C4",
    colorIconHover: "#79B995",
    colorLink: "#79B995",
    colorLinkHover: "#91CBA9",
    colorLinkActive: "#91CBA9",
    colorPrimary: "#79B995",
    colorPrimaryHover: "#91CBA9",
    colorPrimaryActive: "#91CBA9",
    colorTextPlaceholder: "#C4C4C4",
    colorTextDisabled: "#C4C4C4",
    colorTextHeading: "#F5F5F5",
    colorTextLabel: "#F5F5F5",
    }
  },
};
