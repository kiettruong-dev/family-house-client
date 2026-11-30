import { Flex, Typography } from "antd";

type HeaderContentProp = {
  content: string;
  secondaryContent?: string | null
};
const HeaderContent = (prop: HeaderContentProp) => {
  const { content, secondaryContent } = prop;
  return( 
    <Flex vertical gap={10} >
        <Typography.Title level={2}>{content}</Typography.Title>
        {secondaryContent && <Typography.Text type="secondary">{secondaryContent}</Typography.Text>}
    </Flex>
   )
  
};

export default HeaderContent;
