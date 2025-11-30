import initialFoydalanuvchilar from "../state/initialFoydalanuvchilar";
import { ADD_EDIT_TASK } from "../type";

const reducer3 = (state = initialFoydalanuvchilar, action) => {
  switch(action.type){
    case ADD_EDIT_TASK:
      return {
        ...state,
        applications: state.applications.map((item) =>
          item.id === action.payload.id 
            ? { ...item, roli: action.payload.newText } 
            : item
        )
      };

    default:
      return state;
  }
};

export default reducer3;
