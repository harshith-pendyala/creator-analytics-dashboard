import axios from 'axios'

const KEY = process.env.REACT_APP_YOUTUBE_API_KEY

if (!KEY) {
    // eslint-disable-next-line no-console
    console.warn('Missing REACT_APP_YOUTUBE_API_KEY. Copy .env.example to .env and add your YouTube Data API v3 key.')
}

export default axios.create({
    baseURL: 'https://www.googleapis.com/youtube/v3',
    params: {
        part: 'snippet,statistics',
        key: KEY,
    },
});
