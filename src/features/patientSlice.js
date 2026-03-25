import { createSlice } from "@reduxjs/toolkit";

const patientSlice = createSlice({
  name: "patient",
  initialState: { list: [], view: "grid" },
  reducers: {
    setPatients: (state, action) => {
      state.list = action.payload;
    },
    toggleView: (state) => {
      state.view = state.view === "grid" ? "list" : "grid";
    },
  },
});

export const { setPatients, toggleView } = patientSlice.actions;
export default patientSlice.reducer;