import { useEffect } from "react";
import { useDispatch, useSelector } from "umi";
import { Table } from "antd";

export default function ServicePage() {

  const dispatch = useDispatch();
  const services = useSelector((state:any) => state.service.list);

  useEffect(() => {
    dispatch({
      type: "service/fetch"
    });
  }, []);

  const columns = [
    { title: "Tên dịch vụ", dataIndex: "name" },
    { title: "Giá", dataIndex: "price" },
    { title: "Thời gian (phút)", dataIndex: "duration" }
  ];

  return (
    <Table
      rowKey="id"
      columns={columns}
      dataSource={services}
    />
  );
}