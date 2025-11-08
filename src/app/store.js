import { configureStore } from "@reduxjs/toolkit";

DataTransfer;
import fruitsReducer from "../app/features/fruitsSlice";
export const store = configureStore({
  reducer: {
    fruitsBasket: fruitsReducer,
  },
});
