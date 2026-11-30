import { Layout } from "antd";
import SiderLayout from "./sider.layout";
import HeaderLayout from "./header.layout";
import ContentLayout from "./content.layout";
import { useState } from "react";
import { layoutStyle } from "./styles.layout";
import { items } from "../constants";
const RootLayout = () => {
 
  const [collapsed, setCollapsed] = useState(false);
  
  return (
    <Layout style={layoutStyle}>
      <SiderLayout collapsed={collapsed} items={items} />
      <Layout>
        <HeaderLayout collapsed={collapsed} onToggleCollapsed={() => setCollapsed((c) => !c)} />
        <ContentLayout />
      </Layout>
    </Layout>
  );
};

export default RootLayout;
