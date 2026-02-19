import {List } from "antd";

type InstructionListProps = {
  data: string[];
};

function InstructionList({ data }: InstructionListProps) {

  return (
    <>

      <List
        size="small"
        bordered
        dataSource={data}
        renderItem={(item) => <List.Item>{item}</List.Item>}
      />
    </>
  );
}

export default InstructionList;
