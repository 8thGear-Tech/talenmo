export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  date: string;
  image: string;
  excerpt?: string;
}

export const BLOG_POSTS: BlogPost[] = [
  {
    id: "1",
    slug: "5-hiring-mistakes-msmes-make",
    title: "5 Hiring Mistakes MSMEs Make — And How to Avoid Them",
    date: "January 9, 2026",
    image: "/images/blog/post-1.jpg",
    excerpt:
      "Discover the most common recruitment pitfalls that small businesses fall into and the practical steps to avoid them.",
  },
  {
    id: "2",
    slug: "how-to-write-a-job-description",
    title: "How to Write a Job Description That Attracts Qualified Candidates",
    date: "January 15, 2026",
    image: "/images/blog/post-2.jpg",
    excerpt:
      "A well-crafted job description is your first filter. Learn how to write one that brings in the right talent.",
  },
  {
    id: "3",
    slug: "why-employees-leave-small-businesses",
    title: "Why Employees Leave Small Businesses (And How to Improve Retention)",
    date: "January 25, 2026",
    image: "/images/blog/post-3.jpg",
    excerpt:
      "Retention is just as important as recruitment. Here's what drives staff turnover in SMEs and how to fix it.",
  },
  {
    id: "4",
    slug: "optimizing-business-success-through-training",
    title: "Optimizing Business Success Through Training Programs and a Growth-Driven Culture",
    date: "February 1, 2026",
    image: "/images/blog/post-4.jpg",
    excerpt:
      "Building a culture of continuous learning is one of the most effective ways to grow your team and your business.",
  },
  {
    id: "5",
    slug: "why-outsourcing-recruitment-in-nigeria-saves-time",
    title: "Why Outsourcing Recruitment in Nigeria Saves Time and Money",
    date: "February 5, 2026",
    image: "/images/blog/post-5.jpg",
    excerpt:
      "Recruitment takes time and resources. Find out why more Nigerian businesses are turning to professional talent firms.",
  },
  {
    id: "6",
    slug: "how-to-build-a-strong-team-with-limited-budget",
    title: "How to Build a Strong Team with Limited Hiring Budget",
    date: "February 12, 2026",
    image: "/images/blog/post-6.jpg",
    excerpt:
      "Budget constraints don't have to mean talent constraints. Practical strategies for hiring well without overspending.",
  },
];