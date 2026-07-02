import {
  FETCH_STUDENTS_REQUEST,
  FETCH_STUDENTS_SUCCESS,
  FETCH_STUDENTS_FAIL,
  ADD_STUDENT_REQUEST,
  ADD_STUDENT_SUCCESS,
  ADD_STUDENT_FAIL,
  UPDATE_STUDENT_REQUEST,
  UPDATE_STUDENT_SUCCESS,
  UPDATE_STUDENT_FAIL,
  DELETE_STUDENT_REQUEST,
  DELETE_STUDENT_SUCCESS,
  DELETE_STUDENT_FAIL,
} from "../actionTypes";

const initialState = {
  students: [],
  loading: false,
  error: null,
};

const studentReducer = (state = initialState, action) => {
  switch (action.type) {
    case FETCH_STUDENTS_REQUEST:
    case ADD_STUDENT_REQUEST:
    case UPDATE_STUDENT_REQUEST:
    case DELETE_STUDENT_REQUEST:
      return { ...state, loading: true, error: null };

    case FETCH_STUDENTS_SUCCESS:
      return { ...state, loading: false, students: action.payload };

    case ADD_STUDENT_SUCCESS:
      return {
        ...state,
        loading: false,
        students: [...state.students, action.payload],
      };

    case UPDATE_STUDENT_SUCCESS:
      return {
        ...state,
        loading: false,
        students: state.students.map((s) =>
          s.id === action.payload.id ? action.payload : s
        ),
      };

    case DELETE_STUDENT_SUCCESS:
      return {
        ...state,
        loading: false,
        students: state.students.filter((s) => s.id !== action.payload),
      };

    case FETCH_STUDENTS_FAIL:
    case ADD_STUDENT_FAIL:
    case UPDATE_STUDENT_FAIL:
    case DELETE_STUDENT_FAIL:
      return { ...state, loading: false, error: action.payload };

    default:
      return state;
  }
};

export default studentReducer;
