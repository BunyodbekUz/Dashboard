import { combineReducers } from "redux";
import reducer1 from "./reducer/reducer1";
import reducer2 from "./reducer/todo";
import reducer3 from "./reducer/foydalanuvchilar";

const rootRedux = combineReducers({
  buttons: reducer1,
  todoList: reducer2,
  todoEdit: reducer3,
});

export default rootRedux;
