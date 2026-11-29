import { Button } from "antd";
import { Header } from "antd/es/layout/layout";
import { headerStyle, wrapperStyle } from "./styles.layout";

interface HeaderProp {
  collapsed: boolean;
  onToggleCollapsed: () => void;
}
const HeaderLayout = (prop: HeaderProp) => {
 
 
  return (
    <div className="sticky top-0 z-10" style={wrapperStyle}>
      <Header style={headerStyle}>
        <Button onClick={prop.onToggleCollapsed}>{prop.collapsed ? "open" : "close"}</Button>
      </Header>
    </div>
  );
};

export default HeaderLayout;
