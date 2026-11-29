import Sider from "antd/es/layout/Sider";
import { LAYOUT_CONSTANTS } from "../constants";
import { siderStyle } from "./styles.layout";
import { Flex, Image, Typography } from "antd";
import logo from "../assets/logo/logo.png";
const SiderLayout = ({ collapsed }: { collapsed: boolean }) => {
  return (
    <Sider
      width={LAYOUT_CONSTANTS.SIDER_WIDTH}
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
          <Typography.Text>Menu</Typography.Text>
        </Flex>
      </Flex>
    </Sider>
  );
};

export default SiderLayout;
