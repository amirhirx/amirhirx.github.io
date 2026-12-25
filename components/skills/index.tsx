import Image from "next/image";

const skills: { icon: string; name: string }[] = [
  { name: "html", icon: "/assets/icons/skills/html.svg" },
  { name: "css", icon: "/assets/icons/skills/css.svg" },
  { name: "tailwindcss", icon: "/assets/icons/skills/tailwind.svg" },
  { name: "javascript", icon: "/assets/icons/skills/js.svg" },
  { name: "typescript", icon: "/assets/icons/skills/ts.svg" },
  { name: "react", icon: "/assets/icons/skills/react.svg" },
  { name: "nextjs", icon: "/assets/icons/skills/next.svg" },
  { name: "cpp", icon: "/assets/icons/skills/cpp.svg" },
  { name: "git", icon: "/assets/icons/skills/git.svg" },
  { name: "github", icon: "/assets/icons/skills/github.svg" },
  { name: "linux", icon: "/assets/icons/skills/linux.svg" },
  { name: "nodejs", icon: "/assets/icons/skills/nodejs.svg" },
  { name: "python", icon: "/assets/icons/skills/python.svg" },
];

export default function Skills() {
  return (
    <section className="space-y-4">
      <h2 className="font-bold text-3xl">مهارت ها</h2>
      <p>
        مهارت‌ها و ابزارهایی که در زمینه برنامه‌نویسی و توسعه نرم‌افزار باهاشون
        کار می‌کنم و در پروژه‌هام ازشون استفاده می‌کنم.
      </p>
      <ul className="flex gap-2 py-2 flex-wrap">
        {skills.map(({ name, icon }) => {
          return (
            <li key={name}>
              <Image src={icon} width={56} height={56} alt={name} />
            </li>
          );
        })}
      </ul>
    </section>
  );
}
