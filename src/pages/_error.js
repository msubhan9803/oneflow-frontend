import { useEffect } from 'react';
import { useRouter } from 'next/router';
import useAuth from '@/lib/hooks/useAuth';
import Spinner from "@/components/shared/Spinner";

function Error({ statusCode }) {
  const router = useRouter();
  const { user } = useAuth(); // Assuming 'user' is null or undefined when not authenticated

  useEffect(() => {
    // Redirect based on authentication status and error code
    if (statusCode === 404) {
      if (user) {
        // User is authenticated, redirect to a different page (e.g., dashboard)
        router.replace('/requests'); // replace with your authenticated user route
      } else {
        // User is not authenticated, redirect to login
        router.replace('/login');
      }
    }
  }, [statusCode, router, user]);

  return (
    <section className=' tw-w-screen tw-h-screen tw-flex tw-justify-center tw-items-center'>
      {/* <Spinner /> */}
    </section>
  );
}

Error.getInitialProps = ({ res, err }) => {
  const statusCode = res ? res.statusCode : err ? err.statusCode : 404;
  return { statusCode };
};

export default Error;
