import { PostType } from "@/app/types";


export default async function Page() {
    const respose = await fetch("https://api.vercel.app/blog");

    const posts: PostType[] = await respose.json();

    console.log(posts[0]);

    return (
        <ul>
            {posts.map((post)=>(
                <li key={post.id}>{post.title}</li>
            ))}
        </ul>
    );
}