import DevCard from "@/components/customs/DevCard";

const developers = [
  {
    name: "John Doe",
    role: "Full-Stack Developer",
    description: "Passionate about building scalable web applications.",
    email: "john.doe@example.com",
    portfolio: "https://johndoe.dev",
    github: "https://github.com/johndoe",
    articlesRead: 42,
    avatar: "https://media.daily.dev/image/upload/s--6Q2lnUNa--/f_auto/v1715581987/avatars/avatar_gKJMx9kKXdRpYViAnTF4H",
    tech: "https://media.daily.dev/image/upload/s--TZIXRVEW--/f_auto/v1707292248/squads/8ccb5b29-1050-49ed-9fd4-d553890497b5",
    topTags: ["React", "TypeScript", "Node.js"],
    rank: "Elite",
  },
  {
    name: "Jane Smith",
    role: "Frontend Developer",
    description: "Specialized in creating beautiful UI with React and Tailwind CSS.",
    email: "jane.smith@example.com",
    portfolio: "https://janesmith.dev",
    github: "https://github.com/janesmith",
    articlesRead: 28,
    avatar: "https://media.daily.dev/image/upload/s--6Q2lnUNa--/f_auto/v1715581987/avatars/avatar_gKJMx9kKXdRpYViAnTF4H",
    tech: "https://media.daily.dev/image/upload/s--TZIXRVEW--/f_auto/v1707292248/squads/8ccb5b29-1050-49ed-9fd4-d553890497b5",
    topTags: ["React", "Tailwind", "UI/UX"],
    rank: "Pro",
  }, {
    name: "John Doe",
    role: "Full-Stack Developer",
    description: "Passionate about building scalable web applications.",
    email: "john.doe@example.com",
    portfolio: "https://johndoe.dev",
    avatar: "https://media.daily.dev/image/upload/s--6Q2lnUNa--/f_auto/v1715581987/avatars/avatar_gKJMx9kKXdRpYViAnTF4H",
    tech: "https://media.daily.dev/image/upload/s--TZIXRVEW--/f_auto/v1707292248/squads/8ccb5b29-1050-49ed-9fd4-d553890497b5",
    github: "https://github.com/johndoe",
    articlesRead: 42,
    topTags: ["React", "TypeScript", "Node.js"],
    rank: "Elite",
  },
  {
    name: "Jane Smith",
    role: "Frontend Developer",
    description: "Specialized in creating beautiful UI with React and Tailwind CSS.",
    email: "jane.smith@example.com",
    portfolio: "https://janesmith.dev",
    avatar: "https://media.daily.dev/image/upload/s--6Q2lnUNa--/f_auto/v1715581987/avatars/avatar_gKJMx9kKXdRpYViAnTF4H",
    tech: "https://media.daily.dev/image/upload/s--TZIXRVEW--/f_auto/v1707292248/squads/8ccb5b29-1050-49ed-9fd4-d553890497b5",
    github: "https://github.com/janesmith",
    articlesRead: 28,
    topTags: ["React", "Tailwind", "UI/UX"],
    rank: "Pro",
  },
];

export default function DevCardPage() {
  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-900 flex flex-col items-center justify-center p-4 gap-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {developers.map((dev, index) => (
          <DevCard
            key={index}
            name={dev.name}
            role={dev.role}
            description={dev.description}
            email={dev.email}
            portfolio={dev.portfolio}
            avatar={dev.avatar}
            tech={dev.tech}
            github={dev.github}
            articlesRead={dev.articlesRead}
            topTags={dev.topTags}
            rank={dev.rank}
          />
        ))}
      </div>
    </div>
  );
}