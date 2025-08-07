import CheapestTLDTable from '@/components/CheapestTLDTable';

// 服务器端数据获取函数
async function getCheapestTLDs(searchParams: { [key: string]: string | string[] | undefined }) {
  const protocol = 'http'
  const host = process.env.VERCEL_URL || process.env.NEXT_PUBLIC_API_URL || 'localhost:3000';
  const baseUrl = `${protocol}://${host}`;
  
  // 从 searchParams 构建查询参数
  const params = new URLSearchParams();
  
  // 设置分页参数，如果未提供则使用默认值
  params.set('page', typeof searchParams.page === 'string' ? searchParams.page : '1');
  params.set('limit', typeof searchParams.limit === 'string' ? searchParams.limit : '20');
  
  // 设置排序参数
  if (searchParams.sortBy) {
    params.set('sortBy', String(searchParams.sortBy));
  }
  if (searchParams.sortOrder) {
    params.set('sortOrder', String(searchParams.sortOrder));
  }
  
  // 设置过滤参数
  if (searchParams.tldName) {
    params.set('tldName', String(searchParams.tldName));
  }
  
  const response = await fetch(`${baseUrl}/api/cheapest-tlds?${params.toString()}`, {
    next: { revalidate: 60 } // 每60秒重新验证数据
  });
  
  if (!response.ok) {
    throw new Error('Failed to fetch cheapest TLDs');
  }
  
  return response.json();
}

interface PageProps {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}

export default async function CheapestTLDsPage({
  searchParams,
}: PageProps) {
  // 在服务器端预先获取数据，传入 URL 参数
  const { prices, pagination } = await getCheapestTLDs(await searchParams);
  
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="text-center mb-8">
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Cheapest Registrars for Domain Extensions
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            View the cheapest registrar for each domain extension to quickly find the most affordable registration option
          </p>
        </div>

        <CheapestTLDTable initialPrices={prices} initialPagination={pagination} />

        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
              Smart Comparison
            </h3>
            <p className="text-gray-600 dark:text-gray-400">
              Automatically compare quotes from all registrars for each domain extension
            </p>
          </div>

          <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
              Real-time Updates
            </h3>
            <p className="text-gray-600 dark:text-gray-400">
              Data updates in real-time to ensure accurate pricing information
            </p>
          </div>

          <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
              Comprehensive Coverage
            </h3>
            <p className="text-gray-600 dark:text-gray-400">
              Complete pricing information covering mainstream and emerging domain extensions
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}