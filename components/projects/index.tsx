import Link from "next/link";
import { GithubIcon } from "../ui/github";
import { EarthIcon } from "../ui/earth";

const projects: {
  id: string;
  title: string;
  description: string;
  repoUrl?: string;
  preview?: string;
}[] = [
  {
    id: "kara",
    title: "کارا",
    description: "وب اپلیکیشن مدیریت پروژه - در حال توسعه",
    repoUrl: "https://github.com/amirhirx/kara",
  },
  {
    id: "ecommerce-website",
    title: "وبسایت فروشگاهی",
    description: "فرانت اند یه وبسایت فروشگاهی -  در حال توسعه",
    repoUrl: "https://github.com/amirhirx/ecommerce-website",
  },
];

export default function Projects() {
  return (
    <section className="space-y-4">
      <h2 className="text-3xl font-bold">پروژه ها</h2>
      <div className="grid md:grid-cols-2 grid-cols-1 gap-4">
        {projects.map(({ title, description, preview, repoUrl }) => {
          return (
            <div key={title} className="p-2 space-y-1">
              <div className="flex items-center gap-4">
                <h3 className="text-2xl font-medium">{title}</h3>
                <div className="flex items-center gap-2">
                  {repoUrl && (
                    <Link href={repoUrl} className="block" target="_blank">
                      <GithubIcon />
                    </Link>
                  )}
                  {preview && (
                    <Link href={preview} className="block" target="_blank">
                      <EarthIcon />
                    </Link>
                  )}
                </div>
              </div>
              <p>{description}</p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
