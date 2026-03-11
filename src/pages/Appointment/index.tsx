import { useEffect } from "react";
import { useDispatch, useSelector } from "umi";
import { Form, Select, DatePicker, TimePicker, Button, message } from "antd";
import { Input } from "antd";

export default function AppointmentPage(){

  const dispatch = useDispatch();

  const employees = useSelector((state:any)=>state.employee.list);
  const services = useSelector((state:any)=>state.service.list);
  const appointments = useSelector((state:any)=>state.appointment.list);

  const [form] = Form.useForm();

  useEffect(()=>{
    dispatch({type:"employee/fetch"});
    dispatch({type:"service/fetch"});
    dispatch({type:"appointment/fetch"});
  },[]);

  const submit = (values:any)=>{

    const employeeId = values.employeeId;
    const date = values.date.format("YYYY-MM-DD");
    const time = values.time.format("HH:mm");

    const employee = employees.find((e:any)=>e.id === employeeId);

    // kiểm tra trùng giờ
    const conflict = appointments.find(
      (a:any)=>
        a.employeeId === employeeId &&
        a.date === date &&
        a.time === time
    );

    if(conflict){
      message.error("Nhân viên đã có lịch vào giờ này!");
      return;
    }

    // kiểm tra giới hạn khách/ngày
    const count = appointments.filter(
      (a:any)=>
        a.employeeId === employeeId &&
        a.date === date
    ).length;

    if(count >= employee.limitPerDay){
      message.error("Nhân viên đã đủ khách hôm nay!");
      return;
    }

    dispatch({
      type:"appointment/add",
      payload:{
        id:Date.now(),
        ...values,
        date,
        time,
        status:"Chờ duyệt"
      }
    });

    message.success("Đặt lịch thành công");
    form.resetFields();

  };

  return(

    <Form
      form={form}
      layout="vertical"
      onFinish={submit}
      style={{maxWidth:400}}
    >

      <Form.Item
        name="customerName"
        label="Tên khách hàng"
        rules={[{required:true}]}
      >
        <Input placeholder="Nhập tên khách"/>
      </Form.Item>

      <Form.Item
        name="employeeId"
        label="Nhân viên"
        rules={[{required:true}]}
      >
        <Select>
          {employees.map((e:any)=>(
            <Select.Option key={e.id} value={e.id}>
              {e.name}
            </Select.Option>
          ))}
        </Select>
      </Form.Item>

      <Form.Item
        name="serviceId"
        label="Dịch vụ"
        rules={[{required:true}]}
      >
        <Select>
          {services.map((s:any)=>(
            <Select.Option key={s.id} value={s.id}>
              {s.name}
            </Select.Option>
          ))}
        </Select>
      </Form.Item>

      <Form.Item
        name="date"
        label="Ngày"
        rules={[{required:true}]}
      >
        <DatePicker/>
      </Form.Item>

      <Form.Item
        name="time"
        label="Giờ"
        rules={[{required:true}]}
      >
        <TimePicker format="HH:mm"/>
      </Form.Item>

      <Button type="primary" htmlType="submit">
        Đặt lịch
      </Button>

    </Form>

  );
}