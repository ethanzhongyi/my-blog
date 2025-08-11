export async function uploadToCloudflare(file: File): Promise<string> {
  const formData = new FormData()
  formData.append('file', file)
  
  const response = await fetch(
    `https://api.cloudflare.com/client/v4/accounts/${process.env.CLOUDFLARE_ACCOUNT_ID}/images/v1`,
    {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${process.env.CLOUDFLARE_API_TOKEN}`
      },
      body: formData
    }
  )
  
  const result = await response.json()
  
  if (!response.ok) {
    throw new Error(`Upload failed: ${result.errors?.[0]?.message || 'Unknown error'}`)
  }
  
  return result.result.variants[0] // 返回图片URL
}