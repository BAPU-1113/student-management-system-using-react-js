import { combineReducers } from "redux";
import studentReducer from "./studentReducer";
import authReducer from "./authReducer";

const rootReducer = combineReducers({
  studentState: studentReducer,
  authState: authReducer,
});

export default rootReducer;
