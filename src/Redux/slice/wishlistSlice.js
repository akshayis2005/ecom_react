import {createSlice} from "@reduxjs/toolkit";
wishlist

const whislistSlice = createSlice({
    name:'wishlist',
    initialState:{
        wishlist:[],
    },
    reducers:{
            addToWishlist:(state,action)=>{
                state.wishlist.push(action.payload)
            }
    }
})

export const {addToWishlist}=wishlistSlice.actions
export default whislistSlice.reducer