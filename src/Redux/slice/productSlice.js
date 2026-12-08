import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";


 export const fetchProducts=createAsyncThunk("fetchProducts/products",async()=>{
    const result= await axios.get('https://dummyjson.com/products')
    console.log(result.data.allProducts);

    return result.data.products
    
})


const productSlice=createSlice({
    name:"products",
    initialState:{
        allProducts:[],
        loading:false,
        error:""
    },
    reducers:{

    },
    extraReducers:(builder)=>{
        builder.addCase(fetchProducts.fulfilled,(state,action)=>{
            state.allProducts=action.payload
        })
    }
})


export default productSlice.reducer