import { MetadataRoute } from 'next';

export const dynamic = 'force-dynamic';

interface SitemapEntry {
  url: string;
  lastModified?: string | Date;
  changeFrequency?: 'always' | 'hourly' | 'daily' | 'weekly' | 'monthly' | 'yearly' | 'never';
  priority?: number;
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = 'http://localhost:3001';
  
  try {
    const articlesResponse = await fetch(`${process.env.NEXT_PUBLIC_CONTENT_API_URL || 'http://localhost:5007'}/api/v1/articles`);
    const articlesData = await articlesResponse.json();
    const articles = articlesData.data?.articles || [];
    
    const categoriesResponse = await fetch(`${process.env.NEXT_PUBLIC_CONTENT_API_URL || 'http://localhost:5007'}/api/v1/categories`);
    const categoriesData = await categoriesResponse.json();
    const categories = categoriesData.data?.categories || [];
    
    const sitemap: SitemapEntry[] = [
      {
        url: baseUrl,
        lastModified: new Date(),
        changeFrequency: 'daily',
        priority: 1,
      },
      {
        url: `${baseUrl}/zh`,
        lastModified: new Date(),
        changeFrequency: 'daily',
        priority: 0.9,
      },
      {
        url: `${baseUrl}/en`,
        lastModified: new Date(),
        changeFrequency: 'daily',
        priority: 0.9,
      },
      {
        url: `${baseUrl}/zh/categories`,
        lastModified: new Date(),
        changeFrequency: 'weekly',
        priority: 0.8,
      },
      {
        url: `${baseUrl}/en/categories`,
        lastModified: new Date(),
        changeFrequency: 'weekly',
        priority: 0.8,
      },
    ];
    
    for (const category of categories) {
      sitemap.push({
        url: `${baseUrl}/zh/categories/${category.id}`,
        lastModified: new Date(),
        changeFrequency: 'weekly',
        priority: 0.7,
      });
      sitemap.push({
        url: `${baseUrl}/en/categories/${category.id}`,
        lastModified: new Date(),
        changeFrequency: 'weekly',
        priority: 0.7,
      });
    }
    
    for (const article of articles) {
      const publishDate = article.publishDate ? new Date(article.publishDate) : new Date();
      sitemap.push({
        url: `${baseUrl}/zh/articles/${article.id}`,
        lastModified: publishDate,
        changeFrequency: 'monthly',
        priority: 0.6,
      });
      sitemap.push({
        url: `${baseUrl}/en/articles/${article.id}`,
        lastModified: publishDate,
        changeFrequency: 'monthly',
        priority: 0.6,
      });
    }
    
    return sitemap;
  } catch (error) {
    console.error('Failed to generate sitemap:', error);
    
    return [
      {
        url: baseUrl,
        lastModified: new Date(),
        changeFrequency: 'daily',
        priority: 1,
      },
      {
        url: `${baseUrl}/zh`,
        lastModified: new Date(),
        changeFrequency: 'daily',
        priority: 0.9,
      },
      {
        url: `${baseUrl}/en`,
        lastModified: new Date(),
        changeFrequency: 'daily',
        priority: 0.9,
      },
    ];
  }
}
