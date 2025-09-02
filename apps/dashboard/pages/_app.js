import '../styles/global.css'; // <-- move the import here

export default function MyApp({ Component, pageProps }) {
  return <Component {...pageProps} />;
}

