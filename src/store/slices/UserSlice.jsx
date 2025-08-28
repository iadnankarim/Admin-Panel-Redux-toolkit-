import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { clearAllUsers } from "../actions";
import axios from "axios";


//async thunk for api call
export const fetchUsers = createAsyncThunk("users/fetchUser",async()=>{
    const response = await axios.get("https://jsonplaceholder.typicode.com/users")
    return response.data.map(user =>user.name)
})

const initialState={
    users:[],
    loading:false,
    error:null
}

const userSlice = createSlice({
    name:'users',
    initialState,
    
    reducers:{
        addUser(state, action){
            state.users.push(action.payload)
        },
        removeUser(state,action){
            // console.log("hi", action.payload)
            state.users.splice(action.payload,1)
            // state.pop(state.payload)
        },
        // clearAllUser(state,action){
        //     console.log("hi")

        //     return []
        // },
    },

    extraReducers(builder){
        builder.addCase(clearAllUsers,(state)=>{
             state.users = [];
             state.loading = false;
             state.error = null;
        })
        
        // fetch
        .addCase(fetchUsers.pending,(state)=>{
            state.loading=true,
            state.error=null
        })
        .addCase(fetchUsers.fulfilled,(state,action)=>{
            state.loading=false,
            state.users = action.payload;
        })
        .addCase(fetchUsers.rejected,(state,action)=>{
            state.loading=false,
            state.error=action.error?.message || "failed to load users"
        })
    }
})

console.log(userSlice.actions.clearAllUsers)

// if action is supposed to by one reducer go with  use reducer
// if action is supposed to be multipe reducer use extrareducer


export default userSlice.reducer;

export const  {addUser,removeUser} = userSlice.actions

