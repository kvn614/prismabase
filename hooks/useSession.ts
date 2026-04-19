import { useState, useEffect } from 'react';
import axios from 'axios';

interface Session {
  user: {
    id: number;
    name: string;
  };
}

const useSession = () => {
  const [session, setSession] = useState<Session | null>(null);

  useEffect(() => {
    const fetchSession = async () => {
      try {
        const response = await axios.get('/api/session');
        setSession(response.data);
      } catch (error) {
        console.error(error);
      }
    };
    fetchSession();
  }, []);

  return session;
};

export default useSession;