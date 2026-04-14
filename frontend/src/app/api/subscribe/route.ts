import { NextRequest, NextResponse } from 'next/server';
import { createNewsletter, getNewsletterByEmail, getAllNewsletters, testConnection } from '@/lib/db';
import logger from '@/lib/logger';

interface SubscribeRequest {
  name: string;
  email: string;
  topics: string[];
  subscribedAt?: string;
}

export async function POST(request: NextRequest) {
  try {
    const dbConnected = await testConnection();
    if (!dbConnected) {
      return NextResponse.json(
        { success: false, message: '数据库连接失败，请稍后重试' },
        { status: 503 }
      );
    }
    
    const body: SubscribeRequest = await request.json();
    
    if (!body.name || !body.name.trim()) {
      return NextResponse.json(
        { success: false, message: '请输入您的姓名' },
        { status: 400 }
      );
    }
    
    if (!body.email || !body.email.trim()) {
      return NextResponse.json(
        { success: false, message: '请输入您的邮箱' },
        { status: 400 }
      );
    }
    
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(body.email)) {
      return NextResponse.json(
        { success: false, message: '请输入有效的邮箱地址' },
        { status: 400 }
      );
    }
    
    const existingSubscriber = await getNewsletterByEmail(body.email);
    
    if (existingSubscriber) {
      return NextResponse.json(
        { success: false, message: '该邮箱已订阅' },
        { status: 409 }
      );
    }
    
    const subscriber = await createNewsletter({
      name: body.name.trim(),
      email: body.email.toLowerCase().trim(),
      topics: body.topics || [],
      subscribed_at: body.subscribedAt ? new Date(body.subscribedAt) : new Date()
    });
    
    logger.info('Subscribe', 'New subscriber', subscriber);
    
    return NextResponse.json(
      { 
        success: true, 
        message: '订阅成功',
        data: {
          id: subscriber.id,
          name: subscriber.name,
          email: subscriber.email,
          topics: subscriber.topics
        }
      },
      { status: 200 }
    );
    
  } catch (error) {
    logger.error('Subscribe', 'Subscription failed', error);
    return NextResponse.json(
      { success: false, message: '订阅失败，请稍后重试' },
      { status: 500 }
    );
  }
}

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const limit = parseInt(searchParams.get('limit') || '100');
    
    const subscribers = await getAllNewsletters(limit);
    
    return NextResponse.json(
      { 
        success: true, 
        data: subscribers,
        total: subscribers.length
      },
      { status: 200 }
    );
  } catch (error) {
    logger.error('Subscribe', 'Failed to get subscribers', error);
    return NextResponse.json(
      { success: false, message: '获取订阅者列表失败' },
      { status: 500 }
    );
  }
}
