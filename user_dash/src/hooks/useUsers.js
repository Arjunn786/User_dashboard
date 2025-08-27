import useSWR from 'swr';

const fetcher = url => fetch(url).then(res => {
  if (!res.ok) throw new Error('Failed to fetch users');
  return res.json();
});

export default function useUsers() {
  const { data, error, mutate, isLoading } = useSWR(
    'https://jsonplaceholder.typicode.com/users',
    fetcher
  );

  return {
    users: Array.isArray(data) ? data : [],
    isLoading: isLoading || (!data && !error),
    isError: !!error,
    mutate
  };
}
