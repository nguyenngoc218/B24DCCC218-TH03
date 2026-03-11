const KEY = "employees";

export const getEmployees = () => {
  const data = localStorage.getItem(KEY);
  return data ? JSON.parse(data) : [];
};

export const addEmployee = (employee: any) => {
  const list = getEmployees();
  const newList = [...list, employee];
  localStorage.setItem(KEY, JSON.stringify(newList));
  return newList;
};

export const updateEmployee = (employee: any) => {
  const list = getEmployees();

  const newList = list.map((e: any) =>
    e.id === employee.id ? employee : e
  );

  localStorage.setItem(KEY, JSON.stringify(newList));

  return newList;
};

export const removeEmployee = (id: number) => {
  const list = getEmployees();

  const newList = list.filter((e: any) => e.id !== id);

  localStorage.setItem(KEY, JSON.stringify(newList));

  return newList;
};