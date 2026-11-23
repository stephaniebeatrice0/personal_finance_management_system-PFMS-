import { createSlice } from '@reduxjs/toolkit';
import { getProducts, getApprovedProducts, registerProduct } from './thunk';

export interface Products {
    id: string;
    code: string;
    name: string;
    productClass: string;
    category: string;
    packSize: string;
    unitOfMeasurement: string;
    productStrength: string;
}

interface ProductState {
    products: Products[];
    error: any;
    isProductSuccess: boolean;
    isProductFail: boolean;
    isProductCreated: boolean;
    loading: boolean;
}

const initialState: ProductState = {
    products: [],
    error: null,
    isProductSuccess: false,
    isProductFail: false,
    isProductCreated: false,
    loading: false,
};

const ProductSlice = createSlice({
    name: 'productSlice',
    initialState: initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder.addCase(getProducts.fulfilled, (state: ProductState, action: any) => {
            state.products = action.payload;
            state.isProductSuccess = true;
            state.isProductFail = false;
            state.loading = false;
        });

        builder.addCase(getProducts.rejected, (state: ProductState, action: any) => {
            state.error = action.payload.error || null;
            state.isProductSuccess = false;
            state.isProductFail = true;
            state.loading = false;
        });
        builder.addCase(getProducts.pending, (state: ProductState) => {
            state.loading = true;
            state.error = null; // Clear any previous error
        });
        builder.addCase(getApprovedProducts.fulfilled, (state: ProductState, action: any) => {
            state.products = action.payload;
            state.isProductSuccess = true;
            state.isProductCreated = false;
        });

        builder.addCase(getApprovedProducts.rejected, (state: ProductState, action: any) => {
            state.error = action.payload.error || null;
            state.isProductSuccess = false;
            state.isProductCreated = false;
        });
        builder.addCase(getApprovedProducts.pending, (state: ProductState) => {
            state.loading = true;
            state.error = null; // Clear any previous error
        });
        builder.addCase(registerProduct.fulfilled, (state: ProductState, action: any) => {
            state.products = action.payload;
            state.isProductSuccess = true;
            state.isProductCreated = false;
        });

        builder.addCase(registerProduct.rejected, (state: ProductState, action: any) => {
            state.error = action.payload.error || null;
            state.isProductSuccess = false;
            state.isProductCreated = false;
        });
        builder.addCase(registerProduct.pending, (state: ProductState) => {
            state.loading = true;
            state.error = null; // Clear any previous error
        });
    },
});

export default ProductSlice.reducer;
