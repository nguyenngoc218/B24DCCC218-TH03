import { getServices } from '@/services/service';

export default {
  namespace: "service",

  state: {
    list: []
  },

  effects: {

    *fetch(_, { call, put }) {
      const data = yield call(getServices);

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