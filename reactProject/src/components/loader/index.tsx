import React from 'react';
import { Flex, Spin } from 'antd';

const Loader: React.FC = () => (
  <Flex align="center" gap="middle">
    <Spin />
  </Flex>
);

export default Loader;