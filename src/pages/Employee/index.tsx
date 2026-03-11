import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "umi";
import { Table, Button, Modal, Form, Input, InputNumber, Space } from "antd";

export default function EmployeePage() {

  const dispatch = useDispatch();
  const employees = useSelector((state:any)=>state.employee.list);

  const [visible,setVisible] = useState(false);
  const [editing,setEditing] = useState<any>(null);

  const [form] = Form.useForm();

  useEffect(()=>{
    dispatch({type:"employee/fetch"});
  },[]);

  // mở form thêm
  const openAdd = ()=>{
    setEditing(null);
    form.resetFields();
    setVisible(true);
  };

  // mở form sửa
  const openEdit = (record:any)=>{
    setEditing(record);
    form.setFieldsValue(record);
    setVisible(true);
  };

  // submit form
  const submit = ()=>{

    form.validateFields().then(values=>{

      if(editing){
        dispatch({
          type:"employee/update",
          payload:{
            ...editing,
            ...values
          }
        });
      }
      else{
        dispatch({
          type:"employee/add",
          payload:{
            id:Date.now(),
            ...values
          }
        });
      }

      setVisible(false);
      form.resetFields();

    });

  };

  const removeEmployee=(id:number)=>{
    dispatch({
      type:"employee/remove",
      payload:id
    });
  };

  const columns=[

    {
      title:"Tên",
      dataIndex:"name"
    },

    {
      title:"Lịch làm",
      dataIndex:"schedule"
    },

    {
      title:"Giới hạn/ngày",
      dataIndex:"limitPerDay"
    },

    {
      title:"Hành động",
      render:(record:any)=>(
        <Space>
          <Button onClick={()=>openEdit(record)}>
            Sửa
          </Button>

          <Button danger onClick={()=>removeEmployee(record.id)}>
            Xóa
          </Button>
        </Space>
      )
    }

  ];

  return(

    <div style={{padding:20}}>

      <Button
        type="primary"
        onClick={openAdd}
        style={{marginBottom:20}}
      >
        Thêm nhân viên
      </Button>

      <Table
        rowKey="id"
        columns={columns}
        dataSource={employees}
      />

      <Modal
        title={editing ? "Sửa nhân viên" : "Thêm nhân viên"}
        visible={visible}
        onOk={submit}
        onCancel={()=>setVisible(false)}
      >

        <Form
          form={form}
          layout="vertical"
        >

          <Form.Item
            name="name"
            label="Tên nhân viên"
            rules={[{required:true,message:"Nhập tên"}]}
          >
            <Input/>
          </Form.Item>

          <Form.Item
            name="schedule"
            label="Lịch làm việc"
          >
            <Input placeholder="VD: 9:00-17:00"/>
          </Form.Item>

          <Form.Item
            name="limitPerDay"
            label="Giới hạn khách/ngày"
            rules={[{required:true,message:"Nhập số khách"}]}
          >
            <InputNumber
              min={1}
              style={{width:"100%"}}
            />
          </Form.Item>

        </Form>

      </Modal>

    </div>

  );
}