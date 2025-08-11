import { notFound } from 'next/navigation'
import Image from 'next/image'
import { MDXRemote } from 'next-mdx-remote/rsc'

async function getPost(slug: string) {
  const res = await fetch(`${process.env.NEXTAUTH_URL}/api/posts/${slug}`, {
    cache: 'no-store'
  })
  
  if (!res.ok) return null
  return res.json()
}

interface Post {
  title: string
  author: string
  createdAt: string
  views: number
  tags?: string[]
  coverImage?: string
  content: string
}

interface Props {
  params: Promise<{ slug: string }>;
}

export default async function PostPage({ params }: Props) {
  const { slug } = await params;
  const post: Post | null  = await getPost(slug)
  
  if (!post) {
    notFound()
  }

  return (
    <article className="container mx-auto px-4 py-8 max-w-4xl">
      {post.coverImage && (
        <div className="relative h-64 md:h-96 w-full mb-8 rounded-lg overflow-hidden">
          <Image
            src={post.coverImage}
            alt={post.title}
            fill
            className="object-cover"
          />
        </div>
      )}
      
      <header className="mb-8">
        <h1 className="text-4xl font-bold mb-4">{post.title}</h1>
        <div className="flex items-center gap-4 text-gray-600">
          <span>作者: {post.author}</span>
          <span>发布于: {new Date(post.createdAt).toLocaleDateString()}</span>
          <span>阅读量: {post.views}</span>
        </div>
        {post.tags && (
          <div className="flex gap-2 mt-4">
            {post.tags.map((tag: string) => (
              <span key={tag} className="px-2 py-1 bg-blue-100 text-blue-800 rounded text-sm">
                {tag}
              </span>
            ))}
          </div>
        )}
      </header>
      
      <div className="prose max-w-none">
        <MDXRemote source={post.content} />
      </div>
    </article>
  )
}