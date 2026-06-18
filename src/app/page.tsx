import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import HeroSection from "@/components/sections/HeroSection";
import AboutSection from "@/components/sections/AboutSection";
import SkillsSection from "@/components/sections/SkillsSection";
import ProjectsSection from "@/components/sections/ProjectsSection";
import BlogPreviewSection from "@/components/sections/BlogSection";
import GalleryPreviewSection from "@/components/sections/GallerySection";
import ContactSection from "@/components/sections/ContactSection";
import { getSiteSettings, getTimeline, getProjects, getSkills, getGalleryPhotos, getBlogPosts } from "@/lib/data";
import { siteConfig as fallbackConfig, blogPosts as fallbackBlogPosts } from "@/lib/config";

export default async function HomePage() {
  const settings = await getSiteSettings();
  const timeline = await getTimeline();
  const projects = await getProjects();
  const skills = await getSkills();
  const galleryPhotos = await getGalleryPhotos();
  const blogPosts = await getBlogPosts();

  // Fallback to config.ts if DB is not available
  const s = settings || fallbackConfig;
  const tl = timeline.length > 0 ? timeline : fallbackConfig.timeline;
  const pj = projects.length > 0 ? projects : fallbackConfig.projects;
  const sk = skills.length > 0 ? skills : fallbackConfig.skills.map((name, i) => ({ id: i + 1, name }));
  const gp = galleryPhotos.length > 0 ? galleryPhotos : fallbackConfig.galleryPhotos.map((p, i) => ({ id: i + 1, ...p }));
  const bp = blogPosts.length > 0 ? blogPosts : fallbackBlogPosts;

  return (
    <>
      <Navbar />
      <main className="flex-1">
        <HeroSection
          name={s.name}
          displayName={s.displayName}
          tagline={s.tagline}
          motto={s.motto}
          avatar={s.avatar}
          tags={typeof s.tags === "string" ? JSON.parse(s.tags) : s.tags}
          github={s.github}
          email={s.email}
          wechatQR={s.wechatQR}
          qqQR={s.qqQR}
        />
        <AboutSection
          location={s.location}
          school={s.school}
          age={s.age}
          gender={s.gender}
          occupation={s.occupation}
          description={s.description}
          timeline={tl}
        />
        <SkillsSection skills={sk} />
        <ProjectsSection projects={pj} />
        <BlogPreviewSection posts={bp} />
        <GalleryPreviewSection photos={gp} />
        <ContactSection
          github={s.github}
          email={s.email}
          wechatQR={s.wechatQR}
          qqQR={s.qqQR}
        />
      </main>
      <Footer
        copyright={s.footer_copyright || s.footer?.copyright}
        icp={s.footer_icp || s.footer?.icp}
        icpLink={s.footer_icpLink || s.footer?.icpLink}
      />
    </>
  );
}
