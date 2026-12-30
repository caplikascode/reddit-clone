import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { getMockPosts } from '../../../data/mockData';

export const fetchActiveRedditPosts = createAsyncThunk(
    'fetch/activeRedditPosts',
    async (activeReddit = 'popular') => {
        try {
            const response = await fetch(`https://www.reddit.com/r/${activeReddit}.json`);
            if (!response.ok) {
                throw new Error(`HTTP ${response.status}`);
            }

            const jsonResponse = await response.json();
            const dataList = jsonResponse?.data?.children || [];

            const posts = dataList.map((reddit) => {
                const data = reddit.data;
                return {
                    title: data.title || '',
                    text: data.selftext || '',
                    author: data.author || 'unknown',
                    comments: data.num_comments || 0,
                    upVotes: data.ups || 0,
                    downVotes: data.downs || 0,
                    timeSince: data.created_utc || Math.floor(Date.now() / 1000),
                    img: data.url || ''
                };
            });

            return { posts, isDemoData: false };
        } catch {
            return { posts: getMockPosts(activeReddit), isDemoData: true };
        }
    }
);

export const activeRedditPostsSlice = createSlice({
    name: 'activeRedditPosts',
    initialState: {
        posts: [],
        filteredPosts: [],
        status: 'idle',
        error: null,
        isDemoData: false
    },
    reducers: {
        loadActiveRedditPost: (state, action) => {
            state.posts.push(action.payload);
            state.filteredPosts.push(action.payload);
        },
        clearPosts: (state) => {
            state.posts = [];
            state.filteredPosts = [];
            state.status = 'idle';
            state.error = null;
        },
        filterFromSearch: (state, action) => {
            const userInput = action.payload.trim().toLowerCase();

            if (!userInput) {
                state.filteredPosts = state.posts;
                return;
            }

            state.filteredPosts = state.posts.filter((post) => {
                const postTitle = (post.title || '').toLowerCase();
                const postText = (post.text || '').toLowerCase();
                return postTitle.includes(userInput) || postText.includes(userInput);
            });
        },

                
        votePost: (state, action) => {
            const { postTitle, voteType } = action.payload; 
            
            const updateVote = (post) => {
                if (post.title !== postTitle) return;
                const currentVote = post.userVote || 0;
                
                if (currentVote === voteType) {
                   
                    post.upVotes -= voteType;
                    post.userVote = 0;
                } else {
                    
                    post.upVotes += voteType - currentVote;
                    post.userVote = voteType;
                }
            };

            state.posts.forEach(updateVote);
            state.filteredPosts.forEach(updateVote);
        }
    },
    extraReducers: (builder) => {
        builder
            .addCase(fetchActiveRedditPosts.pending, (state) => {
                state.status = 'loading';
                state.error = null;
            })
            .addCase(fetchActiveRedditPosts.fulfilled, (state, action) => {
                state.status = 'succeeded';
                state.posts = action.payload.posts;
                state.filteredPosts = action.payload.posts;
                state.isDemoData = action.payload.isDemoData;
            })
            .addCase(fetchActiveRedditPosts.rejected, (state, action) => {
                state.status = 'failed';
                state.error = action.error.message || 'Failed to load posts';
            });
    }
});

export const { loadActiveRedditPost, clearPosts, filterFromSearch, votePost } = activeRedditPostsSlice.actions;
export const selectActiveRedditPosts = (state) => state.activeRedditPosts;
export default activeRedditPostsSlice.reducer;