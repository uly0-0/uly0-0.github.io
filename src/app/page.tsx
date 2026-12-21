'use client';

import Layout from '@/components/Layout';
import About from '@/sections/About';
import Experience from '@/sections/Experience';
import Certifications from '@/sections/Certifications';
import Projects from '@/sections/Projects';
import Writing from '@/sections/Writing';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <Layout>
      {/* Sections */}
      <About />
      <Experience />
      <Certifications />
      <Projects />
      <Writing />

      {/* Footer */}
      <Footer />
    </Layout>
  );
}
