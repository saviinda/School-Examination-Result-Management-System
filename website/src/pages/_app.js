import '../styles/globals.css';
import Head from 'next/head';

function MyApp({ Component, pageProps }) {
  return (
    <>
      <Head>
        <title>Apex Academy | School Exam & Result Portal</title>
        <meta name="description" content="Discover schedules, courses, results, and student academic performance trackers at Apex Academy." />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="true" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Outfit:wght@400;500;600;700&display=swap" rel="stylesheet" />
      </Head>
      <div className="min-h-screen flex flex-col font-sans selection:bg-primary-500 selection:text-white">
        <Component {...pageProps} />
      </div>
    </>
  );
}

export default MyApp;
