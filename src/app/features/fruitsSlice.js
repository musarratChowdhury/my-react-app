import { createReducer, createSlice } from "@reduxjs/toolkit";

const initialState = {
  fruits: [
    { name: "Apple", amount: 5 },
    { name: "Banana", amount: 3 },
    { name: "Orange", amount: 8 },
  ],
};

const fruitsSlice = createSlice({
  name: "fruits",
  initialState,
  reducers: {
    addFruit: (state, action) => {
      console.log(action.type);
      state.fruits.push(action.payload);
    },
    removeFruit: (state, action) => {
      state.fruits.splice(action.payload, 1);
    },
  },
});

export default fruitsSlice.reducer;
export const { addFruit, removeFruit } = fruitsSlice.actions;
