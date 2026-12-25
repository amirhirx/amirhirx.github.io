import Link from "next/link";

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
    id: "kara",
    title: "کارا",
    description:
      "لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ، و با استفاده از طراحان گرافیک است، چاپگرها و متون بلکه روزنامه و مجله در ستون و سطرآنچنان که لازم است، و برای شرایط فعلی",
  },
  {
    id: "kara",
    title: "کارا",
    description:
      "لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ، و با استفاده از طراحان گرافیک است، چاپگرها و متون بلکه روزنامه و مجله در ستون و سطرآنچنان که لازم است، و برای شرایط فعلی",
  },
];

export default function Projects() {
  return (
    <section className="space-y-4">
      <h2 className="text-2xl font-bold">پروژه ها</h2>
      <div className="grid grid-cols-2 gap-4">
        {projects.map(({ title, description, preview, repoUrl }) => {
          return (
            <div key={title} className="p-2 space-y-1">
              <h3 className="text-xl font-medium">{title}</h3>
              <p>{description}</p>
              <div>
                {repoUrl && (
                  <Link href={repoUrl} className="block" target="_blank">
                    {repoUrl}
                  </Link>
                )}
                {preview && (
                  <Link href={preview} className="block" target="_blank">
                    {preview}
                  </Link>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
