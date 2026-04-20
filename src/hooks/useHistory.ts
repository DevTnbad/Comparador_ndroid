import { useCallback, useEffect, useState } from 'react';
import { listComparisons } from '../database/comparisonRepository';
import { ComparisonRecord } from '../types/comparison';

export function useHistory(version: number) {
  const [records, setRecords] = useState<ComparisonRecord[]>([]);
  const [loading, setLoading] = useState(true);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const data = await listComparisons();
      setRecords(data);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load, version]);

  return {
    records,
    loading,
    reload: load,
  };
}
