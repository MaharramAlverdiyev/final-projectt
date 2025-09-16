import { createAsyncThunk, createSlice, PayloadAction } from '@reduxjs/toolkit';
import axios from 'axios';

interface BlogItem {
    id: string;
    title: string;
    time: string;
    text: string;
    image: string;
}

interface BlogState {
    value: BlogItem[];
}

const initialState: BlogState = {
    value: [],
};

// Async thunk
export const getBlog = createAsyncThunk<BlogItem[]>(
    "blog/getBlog",
    async () => {
        const { data } = await axios.get("https://67439199b7464b1c2a6539c0.mockapi.io/Bloq");
        return data;
    }
);

// Slice
export const blogSlice = createSlice({
    name: 'blog',
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder.addCase(getBlog.fulfilled, (state, action: PayloadAction<BlogItem[]>) => {
            state.value = action.payload;
        });
    }
});

export default blogSlice.reducer;
