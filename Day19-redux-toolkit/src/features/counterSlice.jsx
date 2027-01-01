import { createSlice } from "@reduxjs/toolkit";

const counterSlice = createSlice({
    name:"counter",
    // This is a state for holding a data 
    initialState:{
        count:0,
    },
    //  here is the action for updating the state 
    reducers:{
        // state jo hai initialstate ko point krta hai 
        increment :(state) => {
            state.count++;
        },
        decrement:(state) => {
            state.count--;
        },
    }
});

 export const {increment , decrement} = counterSlice.actions;

 export default counterSlice.reducer; 