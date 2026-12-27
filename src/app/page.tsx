import { getPortfolioData } from '@/lib/api';
import { getPosts } from '@/lib/wp-posts';
import { Nav } from '@/components/layout/Nav';
import { HeroSection } from '@/components/sections/HeroSection';
import { AboutSection } from '@/components/sections/AboutSection';
import { ServicesSection } from '@/components/sections/ServicesSection';
import { ExperienceSection } from '@/components/sections/ExperienceSection';
import { TechStackSection } from '@/components/sections/TechStackSection';
import { ProjectsCarousel } from '@/components/sections/ProjectsSection';
import { VenturesSection } from '@/components/sections/VenturesSection';
import { IndustriesSection } from '@/components/sections/IndustriesSection';
import { BlogSection } from '@/components/sections/BlogSection';
import { TestimonialsSection } from '@/components/sections/TestimonialsSection';
import { ContactSection } from '@/components/sections/ContactSection';
import { Footer } from '@/components/layout/Footer';
import { getClientProjects, getVentures } from '@/lib/ventures';

const HOMEPAGE_POST_LIMIT = 4;

// ISR: revalidate every hour
export const revalidate = 3600;

export default async function HomePage() {
  const [data, posts] = await Promise.all([getPortfolioData(), getPosts()]);
  const {
    projects, services, experience, skills, testimonials, clients, resumeUrl, profile,
    highlightedCards, techStackSection, industriesSection, testimonialsSection,
  } = data;

  const clientProjects = getClientProjects(projects);

  return (
    <main>
      <Nav social={profile.social} />
      <HeroSection resumeUrl={resumeUrl} profile={profile} highlightedCards={highlightedCards} clients={clients} />
      <AboutSection profile={profile} />
      <ServicesSection services={services} />
      <ExperienceSection experience={experience} skills={skills} />
      <TechStackSection section={techStackSection} />
      <ProjectsCarousel projects={clientProjects} />
      <VenturesSection ventures={getVentures(projects)} />
      <IndustriesSection section={industriesSection} />
      <BlogSection posts={posts.slice(0, HOMEPAGE_POST_LIMIT)} />
      <TestimonialsSection testimonials={testimonials} section={testimonialsSection} />
      <ContactSection profile={profile} />
      <Footer social={profile.social} name={profile.name} />
    </main>
  );
}
