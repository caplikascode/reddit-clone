export const mockSubReddits = [
    { name: 'Home', img: 'self' },
    { name: 'reactjs', img: 'self' },
    { name: 'javascript', img: 'self' },
    { name: 'webdev', img: 'self' },
    { name: 'programming', img: 'self' }
];

export const mockPostsBySubreddit = {
    popular: [
        {
            title: 'Why Redux Toolkit is still great for small-to-medium apps',
            text: 'With createSlice and createAsyncThunk, boilerplate is minimal and state updates stay predictable.',
            author: 'dev_kaunas',
            comments: 42,
            upVotes: 318,
            downVotes: 0,
            timeSince: Math.floor(Date.now() / 1000) - 3600 * 3,
            img: ''
        },
        {
            title: 'Clean UI tips for modern web apps',
            text: 'Consistent spacing, clear visual hierarchy, and thoughtful empty/loading states make a huge difference.',
            author: 'ui_builder',
            comments: 19,
            upVotes: 154,
            downVotes: 0,
            timeSince: Math.floor(Date.now() / 1000) - 3600 * 7,
            img: ''
        }
    ],
    reactjs: [
        {
            title: 'React 19 features you will actually use every day',
            text: 'Sharing a quick breakdown of the patterns that simplified our forms and async state handling.',
            author: 'react_enthusiast',
            comments: 64,
            upVotes: 489,
            downVotes: 0,
            timeSince: Math.floor(Date.now() / 1000) - 3600 * 5,
            img: ''
        }
    ],
    javascript: [
        {
            title: 'Handling CORS gracefully in frontend portfolio projects',
            text: 'Public APIs change rules constantly. Always check response.ok and provide a clean fallback or demo mode.',
            author: 'js_craft',
            comments: 27,
            upVotes: 215,
            downVotes: 0,
            timeSince: Math.floor(Date.now() / 1000) - 3600 * 10,
            img: ''
        }
    ],
    webdev: [
        {
            title: 'Showoff Saturday: Built a Reddit clone with React & Redux',
            text: 'Includes subreddit switching, search filtering, and resilient data fetching with fallback demo data.',
            author: 'caplikascode',
            comments: 15,
            upVotes: 128,
            downVotes: 0,
            timeSince: Math.floor(Date.now() / 1000) - 3600 * 2,
            img: ''
        }
    ],
    programming: [
        {
            title: 'Writing clear README files that recruiters actually read',
            text: 'Lead with a one-sentence summary, add a live demo link at the top, and keep setup instructions short.',
            author: 'career_dev',
            comments: 31,
            upVotes: 276,
            downVotes: 0,
            timeSince: Math.floor(Date.now() / 1000) - 3600 * 12,
            img: ''
        }
    ]
};

export function getMockPosts(subreddit = 'popular') {
    const key = subreddit.toLowerCase();
    return mockPostsBySubreddit[key] || mockPostsBySubreddit.popular;
}