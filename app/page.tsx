import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import Link from 'next/link'
import Image from 'next/image'

async function getPosts() {
  const res = await fetch(`${process.env.NEXTAUTH_URL}/api/posts`, { 
    cache: 'no-store' 
  })
  return res.json()
}

interface Post {
  _id: string
  title: string
  excerpt: string
  coverImage?: string
  createdAt: string
  slug: string
}

export default async function Home() {
  const { posts } = await getPosts()

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold mb-8">我的博客</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {posts?.map((post: Post) => (
          <Card key={post._id} className="hover:shadow-lg transition-shadow">
            {post.coverImage && (
              <div className="relative h-48 w-full">
                <Image
                  src={post.coverImage}
                  alt={post.title}
                  fill
                  className="object-cover rounded-t-lg"
                />
              </div>
            )}
            <CardHeader>
              <CardTitle className="line-clamp-2">{post.title}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600 mb-4 line-clamp-3">{post.excerpt}</p>
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-500">
                  {new Date(post.createdAt).toLocaleDateString()}
                </span>
                <Button variant="outline" size="sm" asChild>
                  <Link href={`/posts/${post.slug}`}>阅读更多</Link>
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}