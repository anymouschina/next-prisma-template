// app/api/aff/[slug]/route.js (Next.js 13+ App Router)
import { NextRequest, NextResponse } from 'next/server';


export async function GET(request: NextRequest) {
    const searchParams = request.nextUrl.searchParams;
  const targetUrl = searchParams.get('target');
  // 重定向到目标链接
  if(targetUrl){
    return NextResponse.redirect(targetUrl);
  }else{
    return NextResponse.json({
        message: 'not found target',
        error: 'server error'
      }, { status: 500 });
  }
}

