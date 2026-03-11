import { useEffect } from "react";
import { useDispatch, useSelector } from "umi";
import { Table, Select, Tag } from "antd";

export default function AppointmentManage(){

  const dispatch = useDispatch();
  const appointments = useSelector((state:any)=>state.appointment.list);

  useEffect(()=>{
    dispatch({type:"appointment/fetch"});
  },[]);

  // đổi trạng thái
  const updateStatus = (record:any, value:string)=>{

    dispatch({
      type:"appointment/update",
      payload:{
        ...record,
        status:value
      }
    });

  };

  const getColor=(status:string)=>{

    if(status==="Chờ duyệt") return "orange";
    if(status==="Xác nhận") return "blue";
    if(status==="Hoàn thành") return "green";
    if(status==="Hủy") return "red";

    return "default";

  };

  const columns=[

    {
      title:"Khách",
      dataIndex:"customerName"
    },

    {
      title:"Ngày",
      dataIndex:"date"
    },

    {
      title:"Giờ",
      dataIndex:"time"
    },

    {
      title:"Trạng thái",
      render:(record:any)=>(
        <Tag color={getColor(record.status)}>
          {record.status}
        </Tag>
      )
    },

    {
      title:"Cập nhật trạng thái",
      render:(record:any)=>(
        <Select
          value={record.status}
          style={{width:150}}
          onChange={(value)=>updateStatus(record,value)}
        >
          <Select.Option value="Chờ duyệt">Chờ duyệt</Select.Option>
          <Select.Option value="Xác nhận">Xác nhận</Select.Option>
          <Select.Option value="Hoàn thành">Hoàn thành</Select.Option>
          <Select.Option value="Hủy">Hủy</Select.Option>
        </Select>
      )
    }

  ];

  return(

    <div style={{padding:20}}>

      <Table
        rowKey="id"
        columns={columns}
        dataSource={appointments}
      />

    </div>

  );

}