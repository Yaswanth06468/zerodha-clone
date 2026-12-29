import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import Hero from '../components/Hero';
import Awards from '../components/Awards';
import Statistics from '../components/Statistics';
import OpenAccount from '../components/OpenAccount';

function Home() {
  const { hash } = useLocation();

  useEffect(() => {
    if (hash === '#open-account') {
      const target = document.getElementById('open-account');
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  }, [hash]);

  return (
    <>
      <Hero />
      <Awards />
      <Statistics />
      <OpenAccount />
    </>
  );
}

export default Home;
