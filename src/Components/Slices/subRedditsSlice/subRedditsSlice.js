import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { mockSubReddits } from '../../../data/mockData';

export const fetchSubReddits = createAsyncThunk(
    'fetch/subReddits',
    async () => {
        try {
            const response = await fetch('https://www.reddit.com/r/popular.json');
            if (!response.ok) {
                throw new Error(`HTTP ${response.status}`);
            }

            const jsonResponse = await response.json();
            const dataList = jsonResponse?.data?.children || [];

            const names = dataList.map((reddit) => ({
                name: reddit.data.subreddit,
                img: reddit.data.thumbnail
            }));

            return { subReddits: names, isDemoData: false };
        } catch {
            return { subReddits: mockSubReddits, isDemoData: true };
        }
    }
);

export const subRedditsSlice = createSlice({
    name: 'allSubReddits',
    initialState: {
        subReddits: [{ name: 'Home', img: 'self' }],
        status: 'idle',
        error: null,
        isDemoData: false
    },
    reducers: {
        pushSubReddit: (state, action) => {
            const exists = state.subReddits.some(
                (item) => item.name.toLowerCase() === action.payload.name.toLowerCase()
            );
            if (!exists) {
                state.subReddits.push(action.payload);
            }
        }
    },
    extraReducers: (builder) => {
        builder
            .addCase(fetchSubReddits.pending, (state) => {
                state.status = 'loading';
                state.error = null;
            })
            .addCase(fetchSubReddits.fulfilled, (state, action) => {
                state.status = 'succeeded';
                state.isDemoData = action.payload.isDemoData;

                action.payload.subReddits.forEach((each) => {
                    const exists = state.subReddits.some(
                        (one) => one.name.toLowerCase() === each.name.toLowerCase()
                    );
                    if (!exists) {
                        state.subReddits.push(each);
                    }
                });
            })
            .addCase(fetchSubReddits.rejected, (state, action) => {
                state.status = 'failed';
                state.error = action.error.message || 'Failed to load subreddits';
            });
    }
});

export const { pushSubReddit } = subRedditsSlice.actions;
export const selectSubReddits = (state) => state.allSubReddits;
export default subRedditsSlice.reducer;