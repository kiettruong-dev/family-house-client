import Sider from "antd/es/layout/Sider";
import { LAYOUT_CONSTANTS } from "../constants";
import { siderStyle } from "./styles.layout";
import { Flex, Image, Menu, Typography, type MenuProps } from "antd";
import logo from "../assets/logo/logo.png";
import type { MenuItemType } from "../types/menu.type";
import { Link, useLocation } from "react-router-dom";
import { useBreakPoint } from "../hooks/useBreakePoint";

const SiderLayout = ({
  collapsed,
  items,
}: {
  collapsed: boolean;
  items: MenuItemType[];
}) => {
  const { pathname } = useLocation();
  const {isLargeDesktop} = useBreakPoint()
  const renderLabel = (label: string, url?: string): React.ReactNode =>
    url ? <Link to={url}>{label}</Link> : label;

  const toAntdItems = (list: MenuItemType[]): MenuProps["items"] =>
    list.map(({ key, label, icon, url, children }) => ({
      key,
      label: renderLabel(label, url),
      icon,
      ...(children && {
        children: children.map((child) => ({
          ...("key" in child && { key: child.key }),
          label: renderLabel(child.label, child.url),
          icon: child.icon,
        })),
      }),
    }));

  const findActive = (list: MenuItemType[], pathname: string) => {
    for (const item of list) {
      if (item.url === pathname)
        return { selected: item.key, parent: undefined };
      const child = item.children?.find((c) => c.url === pathname);
      if (child && "key" in child)
        return { selected: String(child.key), parent: item.key };
    }
    return undefined;
  };
  const active = findActive(items, pathname);
  return (
    <Sider
      width={isLargeDesktop ? LAYOUT_CONSTANTS.SIDER_WIDTH_LARGE : LAYOUT_CONSTANTS.SIDER_WIDTH}
      style={siderStyle}
      collapsible
      collapsed={collapsed}
      trigger={null}
    >
      <Flex vertical>
        <Flex
          justify="center"
          align="center"
          className="mb-4! px-2! py-4!"
          gap={10}
        >
          <Image src={logo} width={60} preview={false} />
          {!collapsed && (
            <Typography.Title level={4} style={{ margin: 0 }}>
              Family House
            </Typography.Title>
          )}
        </Flex>
        <Flex justify="center" align="center">
          <Menu
            className="!w-full"
            defaultSelectedKeys={['1']}
            mode="inline"
            inlineCollapsed={collapsed}
            items={toAntdItems(items)}
            selectedKeys={active ? [active.selected] : []}
            defaultOpenKeys={active?.parent ? [active.parent] : []}
          />
        </Flex>
      </Flex>
    </Sider>
  );
};

export default SiderLayout;
