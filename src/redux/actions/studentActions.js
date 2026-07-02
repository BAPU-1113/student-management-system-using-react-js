import api from "../../services/api";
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

// ------- Fetch Students -------
export const fetchStudents = () => async (dispatch) => {
  dispatch({ type: FETCH_STUDENTS_REQUEST });
  try {
    const response = await api.get("/students");
    dispatch({ type: FETCH_STUDENTS_SUCCESS, payload: response.data });
  } catch (error) {
    dispatch({
      type: FETCH_STUDENTS_FAIL,
      payload: error.message || "Failed to fetch students",
    });
  }
};

// ------- Add Student -------
export const addStudent = (student) => async (dispatch) => {
  dispatch({ type: ADD_STUDENT_REQUEST });
  try {
    const response = await api.post("/students", student);
    dispatch({ type: ADD_STUDENT_SUCCESS, payload: response.data });
    return response.data;
  } catch (error) {
    dispatch({
      type: ADD_STUDENT_FAIL,
      payload: error.message || "Failed to add student",
    });
    throw error;
  }
};

// ------- Update Student -------
export const updateStudent = (id, updatedData) => async (dispatch) => {
  dispatch({ type: UPDATE_STUDENT_REQUEST });
  try {
    const response = await api.put(`/students/${id}`, updatedData);
    dispatch({ type: UPDATE_STUDENT_SUCCESS, payload: response.data });
    return response.data;
  } catch (error) {
    dispatch({
      type: UPDATE_STUDENT_FAIL,
      payload: error.message || "Failed to update student",
    });
    throw error;
  }
};

// ------- Delete Student -------
export const deleteStudent = (id) => async (dispatch) => {
  dispatch({ type: DELETE_STUDENT_REQUEST });
  try {
    await api.delete(`/students/${id}`);
    dispatch({ type: DELETE_STUDENT_SUCCESS, payload: id });
  } catch (error) {
    dispatch({
      type: DELETE_STUDENT_FAIL,
      payload: error.message || "Failed to delete student",
    });
    throw error;
  }
};
