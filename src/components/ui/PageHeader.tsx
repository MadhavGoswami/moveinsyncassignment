type PageHeaderProps = {
  title: string;
};

export default function PageHeader({ title }: PageHeaderProps) {
  return (
    <header className="bg-slate-800 px-6 py-4 text-white">
      <h1 className="text-xl font-bold">{title}</h1>
    </header>
  );
}
