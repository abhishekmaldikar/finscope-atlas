import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

export const fetchCompanyData = createAsyncThunk(
  "company/fetch",
  async (cik) => {
    const res = await axios.get(`/api/company?cik=${cik}`);
    return res.data;
  }
);

const slice = createSlice({
  name: "company",
  initialState: {
    data: null,
    loading: false,
    error: null,
  },
  extraReducers: (b) => {
    b.addCase(fetchCompanyData.pending, (s) => {
      s.loading = true;
    });
    b.addCase(fetchCompanyData.fulfilled, (s, a) => {
      s.loading = false;
      s.data = a.payload;
    });
    b.addCase(fetchCompanyData.rejected, (s) => {
      s.loading = false;
      s.error = "Failed to fetch data";
    });
  },
});

export default slice.reducer;