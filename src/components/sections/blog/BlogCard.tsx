import Image from "next/image";
import Link from "next/link";
import type { BlogPost } from "@/src/data/blogData";

interface BlogCardProps {
  post: BlogPost;
}

export default function BlogCard({ post }: BlogCardProps) {
  return (
    <div className="flex flex-col bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100 hover:shadow-md transition-shadow duration-200">
      {/* Image */}
      <div className="relative h-52 w-full bg-gray-100 shrink-0">
        <Image
          src={post.image}
          alt={post.title}
          fill
          className="object-cover"
        />
      </div>

      {/* Content */}
      <div className="flex flex-col flex-1 p-6 gap-3">
        <h3 className="font-bold text-[#0D1B2A] text-base leading-snug">
          {post.title}
        </h3>
        <p className="text-gray-400 text-xs">{post.date}</p>

        {/* Spacer pushes button to bottom */}
        <div className="flex-1" />

        <Link
          href={`/blog/${post.slug}`}
          className="mt-2 self-start inline-flex items-center gap-1.5 border border-[#0D1B2A] text-[#0D1B2A] text-sm font-semibold px-5 py-2.5 rounded-full hover:bg-[#0D1B2A] hover:text-white transition-colors duration-200"
        >
          Read More <span>›</span>
        </Link>
      </div>
    </div>
  );
}