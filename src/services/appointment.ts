const KEY = "appointments";

const defaultAppointments = [
  {
    id: 1,
    employeeId: 1,
    serviceId: 1,
    customerName: "Lê Minh",
    date: "2026-03-12",
    time: "10:00",
    status: "Chờ duyệt",
  },
];

export const getAppointments = () => {
  let data = localStorage.getItem(KEY);

  if (!data) {
    localStorage.setItem(KEY, JSON.stringify(defaultAppointments));
    return defaultAppointments;
  }

  return JSON.parse(data);
};

export const addAppointment = (appointment:any) => {

  const list = getAppointments();

  const conflict = list.find(
    (a:any) =>
      a.employeeId === appointment.employeeId &&
      a.date === appointment.date &&
      a.time === appointment.time
  );

  if (conflict) {
    throw new Error("Nhân viên đã có lịch giờ này");
  }

  const newList = [...list, appointment];

  localStorage.setItem(KEY, JSON.stringify(newList));

  return newList;

};

// ⭐ thêm hàm update trạng thái
export const updateAppointment = (appointment:any) => {

  const list = getAppointments();

  const newList = list.map((a:any) =>
    a.id === appointment.id ? appointment : a
  );

  localStorage.setItem(KEY, JSON.stringify(newList));

  return newList;

};