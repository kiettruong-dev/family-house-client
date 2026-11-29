import { Layout } from "antd";
import SiderLayout from "./sider.layout";
import HeaderLayout from "./header.layout";
import ContentLayout from "./content.layout";
import { useState } from "react";
const LayoutRoot = () => {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <Layout>
      <SiderLayout collapsed={collapsed} />
      <Layout>
        <HeaderLayout
          collapsed={collapsed}
          onToggleCollapsed={() => setCollapsed((c) => !c)}
        />
        <ContentLayout />
      </Layout>
    </Layout>
  );
};

export default LayoutRoot;
