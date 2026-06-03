import { useState, useEffect } from 'react';
import axios from 'axios';

interface Session {
  userId: string;
  token: string;
}

const useSession = () => {
  const [session, setSession] = useState<Session | null>(null);

  useEffect(() => {
    const storedSession = localStorage.getItem('session');
    if (storedSession) {
      setSession(JSON.parse(storedSession));
    } else {
      axios.get('/api/auth/session').then((response) => {
        setSession(response.data);
      });
    }
  }, []);

  return { session };
};

export default useSession;