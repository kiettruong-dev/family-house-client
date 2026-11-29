import Sider from "antd/es/layout/Sider";
import { LAYOUT_CONSTANTS } from "../constants";
import { siderStyle } from "./styles.layout";
const SiderLayout = ({collapsed}: {collapsed: boolean}) => {
  
  return (
    <Sider width={LAYOUT_CONSTANTS.SIDER_WIDTH} style={siderStyle} collapsible collapsed={collapsed} trigger={null}>
      Sider
    </Sider>
  );
};

export default SiderLayout;
