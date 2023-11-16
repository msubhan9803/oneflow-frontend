import Head from "next/head";
import Header from "./Header";
import Sidebar from "./Sidebar";
import Footer from "./Footer";
import { useState } from "react";
import useAuth from "@/lib/hooks/useAuth";
import useWindowWidth from "@/lib/hooks/useWindowWidth";
import useJobsites from "@/lib/jobsite/useJobsites";
import Notifications from "@/components/shared/Notifications";

export default function DashboardLayout({ title, children, disableSidebar }) {
  const [isOpen, setIsOpen] = useState(false);
  const windowWidth = useWindowWidth(640);
  const isMobile = windowWidth < 1024;
  const { data: jobsites } = useJobsites();
  const { user } = useAuth();
  const hasJobsites = jobsites.totalResults > 0;

  return (
    <>
      {title && (
        <Head>
          <title>{title}</title>
        </Head>
      )}
      <Header setIsOpen={setIsOpen} isOpen={isOpen} isMobile={isMobile} />
      <main id="content" role="main" className="main">
        <Sidebar
          disable={disableSidebar || !hasJobsites || user?.isAccountBlockedDueToPaymentFailed}
          isOpen={windowWidth >= 1024 || isOpen}
          isMobile={isMobile}
          setIsOpen={setIsOpen}
        />
        <div
          style={{
            paddingLeft: windowWidth >= 1024 && "16.25rem",
          }}
        >
          {children}
        </div>
        <Footer
          style={{
            marginLeft: windowWidth >= 1024 && "16.25rem",
          }}
        />
      </main>
      <Notifications />
    </>
  );
}
