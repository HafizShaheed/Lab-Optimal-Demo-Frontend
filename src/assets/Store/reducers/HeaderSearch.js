import { createSlice } from "@reduxjs/toolkit";

const HeaderSearch = createSlice({
    name: "HEADER_SEARCH",
    initialState: {
        searchVal: ''
    },
    reducers: {
        setSearchVal: (state, action) => {
            console.log(action.payload);
            state.searchVal = action.payload;
        }
    }
});

export const { setSearchVal } = HeaderSearch.actions;
export default HeaderSearch.reducer;