import {createSlice} from '@reduxjs/toolkit';
import {getFilteredList} from '../actions/citiesAction';

interface City {
  id: number;
  name: string;
  partner: number;
  partner_name: string;
}

const initialState = {
  cities: [] as City[],
};

const citySlice = createSlice({
  name: 'cities',
  initialState,
  reducers: {},
  extraReducers: builder => {
    builder.addCase(getFilteredList.fulfilled, (state, action) => {
      state.cities = action.payload;
    });
  },
});

export const {} = citySlice.actions;

export default citySlice.reducer;
