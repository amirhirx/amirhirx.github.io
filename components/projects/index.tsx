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
    description:
      "لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ، و با استفاده از طراحان گرافیک است، چاپگرها و متون بلکه روزنامه و مجله در ستون و سطرآنچنان که لازم است، و برای شرایط فعلی",
    repoUrl: "https://github.com/amirhirx/kara",
    preview: "https://example.com",
  },
  {
    id: "kara2",
    title: "کارا",
    description:
      "لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ، و با استفاده از طراحان گرافیک است، چاپگرها و متون بلکه روزنامه و مجله در ستون و سطرآنچنان که لازم است، و برای شرایط فعلی",
  },
  {
    id: "kara3",
    title: "کارا",
    description:
      "لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ، و با استفاده از طراحان گرافیک است، چاپگرها و متون بلکه روزنامه و مجله در ستون و سطرآنچنان که لازم است، و برای شرایط فعلی",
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
