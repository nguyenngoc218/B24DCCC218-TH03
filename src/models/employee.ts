import {
  getEmployees,
  addEmployee,
  updateEmployee,
  removeEmployee
} from "@/services/employee";

export default {

  namespace: "employee",

  state: {
    list: []
  },

  effects: {

    *fetch(_, { call, put }) {

      const data = yield call(getEmployees);

      yield put({
        type: "save",
        payload: data
      });

    },

    *add({ payload }, { call, put }) {

      const data = yield call(addEmployee, payload);

      yield put({
        type: "save",
        payload: data
      });

    },

    *update({ payload }, { call, put }) {

      const data = yield call(updateEmployee, payload);

      yield put({
        type: "save",
        payload: data
      });

    },

    *remove({ payload }, { call, put }) {

      const data = yield call(removeEmployee, payload);

      yield put({
        type: "save",
        payload: data
      });

    }

  },

  reducers: {

    save(state, { payload }) {

      return {
        ...state,
        list: payload
      };

    }

  }

};