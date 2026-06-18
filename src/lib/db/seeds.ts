/**
 * Seed script: initializes the database with data from config.ts
 * Run with: npx tsx src/lib/db/seeds.ts
 */
import { getDb, initDatabase } from "./index";
import { siteConfig, blogPosts } from "../config";
import bcrypt from "bcryptjs";

const DEFAULT_ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || "admin123";

async function seed() {
  await initDatabase();
  const db = getDb();

  // 1. Seed admin user
  const hash = await bcrypt.hash(DEFAULT_ADMIN_PASSWORD, 10);
  await db.execute({
    sql: "INSERT OR IGNORE INTO admin_users (password_hash) VALUES (?)",
    args: [hash],
  });
  console.log("✅ Admin user seeded (password:", DEFAULT_ADMIN_PASSWORD, ")");

  // 2. Seed settings
  const settingsMap: Record<string, string> = {
    name: siteConfig.name,
    displayName: siteConfig.displayName,
    tagline: siteConfig.tagline,
    motto: siteConfig.motto,
    avatar: siteConfig.avatar,
    location: siteConfig.location,
    school: siteConfig.school,
    age: siteConfig.age,
    gender: siteConfig.gender,
    occupation: siteConfig.occupation,
    description: siteConfig.description,
    tags: JSON.stringify(siteConfig.tags),
    github: siteConfig.github,
    email: siteConfig.email,
    wechatQR: siteConfig.wechatQR,
    qqQR: siteConfig.qqQR,
    facebook: siteConfig.facebook,
    twitter: siteConfig.twitter,
    linkedin: siteConfig.linkedin,
    footer_copyright: siteConfig.footer.copyright,
    footer_icp: siteConfig.footer.icp,
    footer_icpLink: siteConfig.footer.icpLink,
  };

  for (const [key, value] of Object.entries(settingsMap)) {
    await db.execute({
      sql: "INSERT OR REPLACE INTO settings (key, value) VALUES (?, ?)",
      args: [key, value],
    });
  }
  console.log("✅ Settings seeded");

  // 3. Seed timeline
  for (const item of siteConfig.timeline) {
    await db.execute({
      sql: "INSERT INTO timeline_items (year, event, display_order) VALUES (?, ?, ?)",
      args: [item.year, item.event, siteConfig.timeline.indexOf(item)],
    });
  }
  console.log("✅ Timeline seeded");

  // 4. Seed projects
  for (const proj of siteConfig.projects) {
    await db.execute({
      sql: "INSERT INTO projects (title, description, link, image_url, tags, display_order) VALUES (?, ?, ?, ?, ?, ?)",
      args: [
        proj.title,
        proj.description,
        proj.link,
        proj.image,
        JSON.stringify(proj.tags),
        siteConfig.projects.indexOf(proj),
      ],
    });
  }
  console.log("✅ Projects seeded");

  // 5. Seed skills
  for (const skill of siteConfig.skills) {
    await db.execute({
      sql: "INSERT OR IGNORE INTO skills (name, display_order) VALUES (?, ?)",
      args: [skill, siteConfig.skills.indexOf(skill)],
    });
  }
  console.log("✅ Skills seeded");

  // 6. Seed gallery photos
  for (const photo of siteConfig.galleryPhotos) {
    await db.execute({
      sql: "INSERT INTO gallery_photos (image_url, alt, category, display_order) VALUES (?, ?, ?, ?)",
      args: [photo.src, photo.alt, photo.category, siteConfig.galleryPhotos.indexOf(photo)],
    });
  }
  console.log("✅ Gallery photos seeded");

  // 7. Seed blog posts
  for (const post of blogPosts) {
    await db.execute({
      sql: "INSERT OR IGNORE INTO blog_posts (slug, title, date, excerpt, tags, cover_image_url, body) VALUES (?, ?, ?, ?, ?, ?, ?)",
      args: [
        post.slug,
        post.title,
        post.date,
        post.excerpt,
        JSON.stringify(post.tags),
        post.coverImage || null,
        "", // empty body, will be filled via admin
      ],
    });
  }
  console.log("✅ Blog posts seeded");

  console.log("\n🎉 Database seeding complete!");
}

seed().catch(console.error);
