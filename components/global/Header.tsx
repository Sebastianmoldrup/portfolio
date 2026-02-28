type HeaderProps = {
  title: string;
  subtitle?: string;
};

export default function Header({ title, subtitle }: HeaderProps) {
  return (
    <div>
      {subtitle && <p className="text-muted-foreground mt-2">{subtitle}</p>}
      <h2 className="text-4xl font-bold">{title}</h2>
    </div>
  );
}
