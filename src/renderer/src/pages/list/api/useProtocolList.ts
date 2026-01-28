import { ekgDataApi } from "@/shared/api";
import { EKGDataListItem } from "@/shared/api/EKGDataApi";
import { useEffect, useState } from "react";

type ProtocolListItem = EKGDataListItem & {
  created_at: string;
};

export const useProtocolList = () => {
  const [protocols, setProtocols] = useState<ProtocolListItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    const fetchProtocols = async () => {
      try {
        setLoading(true);
        const data = (await ekgDataApi.getList()) as ProtocolListItem[];
        setProtocols(data);
      } catch (err) {
        setError(err as Error);
      } finally {
        setLoading(false);
      }
    };

    fetchProtocols();
  }, []);

  return { protocols, loading, error };
};
