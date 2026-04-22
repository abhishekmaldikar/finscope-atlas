import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

export const fetchCompanyData = createAsyncThunk(
  "company/fetch",
  async (cik) => {
    const res = await axios.get(`/api/company?cik=${cik}`);
    return { data: res.data, cik };
  }
);

const slice = createSlice({
  name: "company",
  initialState: {
    data: null,
    loading: false,
    error: null,
    selectedCompany: null,
  },
  reducers: {},
  extraReducers: (b) => {
    b.addCase(fetchCompanyData.pending, (s) => {
      s.loading = true;
    });
    b.addCase(fetchCompanyData.fulfilled, (s, a) => {
      s.loading = false;
      s.data = a.payload.data;
      s.selectedCompany = a.payload.cik;
    });
    b.addCase(fetchCompanyData.rejected, (s) => {
      s.loading = false;
      s.error = "Failed to fetch data";
    });
  },
});

export default slice.reducer;