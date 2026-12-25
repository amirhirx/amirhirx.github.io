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
        لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ، و با استفاده
        از طراحان گرافیک است، چاپگرها و متون بلکه روزنامه و مجله در ستون و
        سطرآنچنان که لازم است، و برای شرایط فعلی تکنولوژی مورد نیاز، و کاربردهای
        متنوع با هدف بهبود ابزارهای کاربردی می باشد، کتابهای زیادی در شصت و سه
        درصد گذشته حال و آینده، شناخت فراوان جامعه و متخصصان را می طلبد، تا با
        نرم افزارها شناخت بیشتری را برای طراحان رایانه ای علی الخصوص طراحان
        خلاقی، و فرهنگ پیشرو در زبان فارسی ایجاد کرد، در این صورت می توان امید
        داشت که تمام و دشواری موجود در ارائه راهکارها، و شرایط سخت تایپ به پایان
        رسد و زمان مورد نیاز شامل حروفچینی دستاوردهای اصلی، و جوابگوی سوالات
        پیوسته اهل دنیای موجود طراحی اساسا مورد استفاده قرار گیرد.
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
