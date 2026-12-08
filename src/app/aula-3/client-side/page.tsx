import { Suspense } from "react";

import Posts from "@/app/components/Posts";
import { PostType } from "@/app/types";


const getPosts = async () => {
    const respose = await fetch("https://api.vercel.app/blog");

   const posts: PostType[] = await respose.json();

   return posts;
}


export default function Page(){

    const posts = getPosts();

    return(
        <Suspense fallback={<div>Loading...</div>}>
            <Posts posts={posts} />
        </Suspense>
    );
}