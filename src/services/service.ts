const KEY = "services";

const defaultServices = [
  {
    id: 1,
    name: "Cắt tóc",
    price: 50000,
    duration: 30,
  },
  {
    id: 2,
    name: "Gội đầu",
    price: 30000,
    duration: 20,
  },
  {
    id: 3,
    name: "Spa mặt",
    price: 150000,
    duration: 60,
  },
];

export const getServices = () => {
  let data = localStorage.getItem(KEY);

  if (!data) {
    localStorage.setItem(KEY, JSON.stringify(defaultServices));
    return defaultServices;
  }

  return JSON.parse(data);
};