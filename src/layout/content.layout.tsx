import { Content } from "antd/es/layout/layout";
import { Outlet } from "react-router-dom";
import { contentStyle } from "./styles.layout";

const ContentLayout = () => {
  

  return (
    <Content style={contentStyle}>
      <Outlet />
    </Content>
  );
};

export default ContentLayout;
