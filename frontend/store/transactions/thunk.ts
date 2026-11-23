import { createAsyncThunk } from "@reduxjs/toolkit";
import { getAllProducts } from "@/helpers/api_impl";
import { createProduct } from "@/helpers/api_impl";
import { updateProduct } from "@/helpers/api_impl";
import { approvedProducts,  } from "@/helpers/api_impl";

export const getProducts = createAsyncThunk("product/getProducts", async () => {
    try{

        const response = await getAllProducts();

        return response;
    } catch (error) {
        return error;
    }
})

export const registerProduct = createAsyncThunk('product/createProduct', async (product: any) => {
    try {
        const response = await createProduct(product);
        // console.log(response);

        return response;
    } catch (error) {
        return error;
    }
})

export const editProduct = createAsyncThunk('product/updateProduct',  async ({ id, product }: { id: string, product: any }) => {
    try {
        const response = await updateProduct(id, product);
        // console.log(response);

        return response;
    } catch (error) {
        return error;
    }
})

export const getApprovedProducts = createAsyncThunk('product/getApprovedProducts',  async () => {
    try {
        const response = await getAllProducts();
        // console.log(response);

        return response;
    } catch (error) {
        return error;
    }
})
