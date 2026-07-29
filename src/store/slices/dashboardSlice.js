import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  loading: false,
  stats: {},
};

const dashboardSlice = createSlice({
  name: 'dashboard',
  initialState,
  reducers: {
    setDashboardLoading(state, action) { state.loading = action.payload; },
    setStats(state, action) { state.stats = action.payload; },
  },
});

export const { setDashboardLoading, setStats } = dashboardSlice.actions;
export default dashboardSlice.reducer;
