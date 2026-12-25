export default function Container({ children }: { children: React.ReactNode }) {
  return <div className="w-10/12 mx-auto space-y-8">{children}</div>;
}
