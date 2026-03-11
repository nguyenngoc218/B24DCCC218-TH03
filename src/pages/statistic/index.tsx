import { useEffect } from "react";
import { useDispatch, useSelector } from "umi";
import { Table, Card, Row, Col } from "antd";

export default function StatisticPage(){

  const dispatch = useDispatch();

  const appointments = useSelector((state:any)=>state.appointment.list);
  const services = useSelector((state:any)=>state.service.list);
  const employees = useSelector((state:any)=>state.employee.list);

  useEffect(()=>{
    dispatch({type:"appointment/fetch"});
    dispatch({type:"service/fetch"});
    dispatch({type:"employee/fetch"});
  },[]);

  // thống kê lịch theo ngày
  const statByDate = {};

  appointments.forEach((a:any)=>{

    if(!statByDate[a.date]){
      statByDate[a.date] = 0;
    }

    statByDate[a.date]++;

  });

  const dateData = Object.keys(statByDate).map(date=>({
    date,
    total:statByDate[date]
  }));

  // doanh thu theo dịch vụ
  const serviceRevenue = {};

  appointments.forEach((a:any)=>{

    const service = services.find((s:any)=>s.id===a.serviceId);

    if(service){

      if(!serviceRevenue[service.name]){
        serviceRevenue[service.name] = 0;
      }

      serviceRevenue[service.name] += service.price || 0;

    }

  });

  const serviceData = Object.keys(serviceRevenue).map(name=>({
    service:name,
    revenue:serviceRevenue[name]
  }));

  // doanh thu theo nhân viên
  const employeeRevenue = {};

  appointments.forEach((a:any)=>{

    const emp = employees.find((e:any)=>e.id===a.employeeId);
    const service = services.find((s:any)=>s.id===a.serviceId);

    if(emp && service){

      if(!employeeRevenue[emp.name]){
        employeeRevenue[emp.name] = 0;
      }

      employeeRevenue[emp.name] += service.price || 0;

    }

  });

  const employeeData = Object.keys(employeeRevenue).map(name=>({
    employee:name,
    revenue:employeeRevenue[name]
  }));

  return(

    <div style={{padding:20}}>

      <Row gutter={20}>

        <Col span={8}>
          <Card title="Lịch hẹn theo ngày">
            <Table
              pagination={false}
              rowKey="date"
              dataSource={dateData}
              columns={[
                {title:"Ngày",dataIndex:"date"},
                {title:"Số lịch",dataIndex:"total"}
              ]}
            />
          </Card>
        </Col>

        <Col span={8}>
          <Card title="Doanh thu theo dịch vụ">
            <Table
              pagination={false}
              rowKey="service"
              dataSource={serviceData}
              columns={[
                {title:"Dịch vụ",dataIndex:"service"},
                {title:"Doanh thu",dataIndex:"revenue"}
              ]}
            />
          </Card>
        </Col>

        <Col span={8}>
          <Card title="Doanh thu theo nhân viên">
            <Table
              pagination={false}
              rowKey="employee"
              dataSource={employeeData}
              columns={[
                {title:"Nhân viên",dataIndex:"employee"},
                {title:"Doanh thu",dataIndex:"revenue"}
              ]}
            />
          </Card>
        </Col>

      </Row>

    </div>

  );

}