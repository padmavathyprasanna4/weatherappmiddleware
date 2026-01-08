// src/reducers/weatherReducer.jsx

import {
  FETCH_WEATHER_REQUEST,
  FETCH_WEATHER_SUCCESS,
  FETCH_WEATHER_FAILURE,
} from "../actions/weatherActions";

const initialState = {
  data: null,     // success payload
  loading: false, // request in progress
  error: null,    // error message
};

export default function weatherReducer(state = initialState, action) {
  switch (action.type) {
    case FETCH_WEATHER_REQUEST:
      return { ...state, loading: true, error: null };

    case FETCH_WEATHER_SUCCESS:
      return { ...state, loading: false, data: action.payload, error: null };

    case FETCH_WEATHER_FAILURE:
      return { ...state, loading: false, error: action.payload };

    default:
      return state;
  }
}
