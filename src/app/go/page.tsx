import { redirect } from 'next/navigation';
interface PageProps {
    searchParams: Promise<{ [key: string]: string }>;
  }
// 正确的类型定义：searchParams 是可选的普通对象，不是 Promise
export default async function GoPage({
    searchParams,
  }: PageProps) {
  // 处理查询参数
  const target = (await searchParams)?.target
  
  if (target) {
    // 执行重定向
    redirect(target);
  }
  
  //  fallback 内容
  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <div className="text-center p-6 bg-white rounded-lg shadow">
        <h1 className="text-2xl font-bold text-gray-900 mb-4">error url</h1>
        <p className="text-gray-600">404 Not Found</p>
      </div>
    </div>
  );
}
    