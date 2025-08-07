
type SearchParams = { [key: string]: string | string[] | undefined };

export async function getPrices(searchParams: SearchParams) {
  const protocol = 'http'
  const host = process.env.VERCEL_URL || process.env.NEXT_PUBLIC_API_URL || 'localhost:3000';
  const baseUrl = `${protocol}://${host}`;
  
  const defaultParams = {
    extension: 'com',
    sortBy: 'registrar',
    sortOrder: 'asc',
    limit: '20',
    page: '1'
  };

  const finalParams = { ...defaultParams, ...searchParams };

  const params = new URLSearchParams();
  for (const [key, value] of Object.entries(finalParams)) {
    if (value) {
        params.set(key, String(value));
    }
  }
  console.log(`${baseUrl}/api/prices?${params.toString()}`,'ssfsf')
  const response = await fetch(`${baseUrl}/api/prices?${params.toString()}`, {
    next: { revalidate: 60 }
  });
  
  if (!response.ok) {
    throw new Error('Failed to fetch prices');
  }

  const data = await response.json();
  return {
    prices: data.prices || [],
    totalCount: data.pagination?.totalCount || 0
  };
}
