import { getAppointments, addAppointment, updateAppointment } from '@/services/appointment';

export default {
  namespace: "appointment",

  state: {
    list: []
  },

  effects: {

    *fetch(_, { call, put }) {

      const data = yield call(getAppointments);

      yield put({
        type: "save",
        payload: data
      });

    },

    *add({ payload }, { call, put }) {

      try {

        const data = yield call(addAppointment, payload);

        yield put({
          type: "save",
          payload: data
        });

      } catch (e) {

        alert("Trùng lịch hẹn!");

      }

    },

    // ⭐ thêm effect update
    *update({ payload }, { call, put }) {

      const data = yield call(updateAppointment, payload);

      yield put({
        type: "save",
        payload: data
      });

    }

  },

  reducers: {

    save(state:any, { payload }:any) {

      return {
        ...state,
        list: payload
      };

    }

  }

};