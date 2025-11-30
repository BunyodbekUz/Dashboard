import initialTodo from "../state/initialTodo";
import { ADD_REMOVE_TRASH } from "../type";

const reducer2 = (state = initialTodo, action) => {
  console.log(action);

  switch (action.type) {
    case ADD_REMOVE_TRASH:
      const task = [...state.applications];
      task.splice(action.payload, 1);
      return { ...state, applications: task }
    default: return state;
  }

};

export default reducer2;
