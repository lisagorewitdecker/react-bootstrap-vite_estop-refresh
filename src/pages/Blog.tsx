import React, { useState, useEffect } from 'react';
import type { Post } from '../types/Post';

import '../types/index';

import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap-icons/font/bootstrap-icons.css';

const Blog: React.FC = () => {
    const [posts, setPosts] = useState<Post[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const controller = new AbortController();
        const postsApiUrl = import.meta.env.VITE_POSTS_API_URL || 'http://localhost:8080/posts';

        fetch(postsApiUrl, { signal: controller.signal })
            .then((response) => {
                if (!response.ok) {
                    throw new Error('Unable to load blog posts. Please try again later.');
                }
                return response.json();
            })
            .then((data: unknown) => {
                if (!Array.isArray(data)) {
                    throw new Error('The blog service returned an invalid response.');
                }
                setPosts(data as Post[]);
            })
            .catch((fetchError: unknown) => {
                if (!controller.signal.aborted) {
                    setError(fetchError instanceof Error
                        ? fetchError.message
                        : 'Unable to load blog posts. Please try again later.');
                }
            })
            .finally(() => {
                if (!controller.signal.aborted) {
                    setLoading(false);
                }
            });

        return () => controller.abort();
    }, []);
    return <div className={"container mt-4"}>
        <h2> BLOG POSTS </h2>
        {loading && <p role="status">Loading blog posts...</p>}
        {error && <p role="alert">{error}</p>}
        {posts.map((post) => <div key={post.id} className={"card my-3 shadow-sm"}>
                <div className={"card-body"}>
                    <h5>{post.title}</h5>
                    <p className="card-text">{post.body}</p>
            </div>
        </div>
        )}
    </div>
}
export default Blog;
