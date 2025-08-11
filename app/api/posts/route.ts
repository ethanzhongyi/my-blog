import { NextRequest, NextResponse } from 'next/server'
import clientPromise from '@/../lib/mongodb'

export async function GET() {
  try {
    const client = await clientPromise
    const db = client.db('blog')
    
    const posts = await db.collection('posts')
      .find({ published: true })
      .sort({ createdAt: -1 })
      .toArray()
    
    return NextResponse.json({ posts })
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch posts' }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const client = await clientPromise
    const db = client.db('blog')
    
    const post = {
      ...body,
      slug: body.title.toLowerCase().replace(/\s+/g, '-'),
      createdAt: new Date(),
      updatedAt: new Date()
    }
    
    const result = await db.collection('posts').insertOne(post)
    
    return NextResponse.json({ success: true, id: result.insertedId })
  } catch (error) {
    return NextResponse.json({ error: 'Failed to create post' }, { status: 500 })
  }
}