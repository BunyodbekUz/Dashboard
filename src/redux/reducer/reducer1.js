import initialState from "../state/initialState";

const reducer1 = (state = initialState, action) => {
  console.log(action);
  return state;
};

export default reducer1;
