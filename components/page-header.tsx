interface PageHeaderProps {
  title: string;
  description?: string;
}

export function PageHeader({ title, description }: PageHeaderProps) {
  return (
    <header className="container pb-10 pt-14 sm:pb-14 sm:pt-20">
      <div className="max-w-4xl space-y-4">
        <h1 className="text-[3.25rem] leading-[0.96] font-semibold tracking-[-0.055em] sm:text-[4.75rem]">{title}</h1>
        {description && (
          <p className="max-w-2xl text-lg leading-relaxed text-muted-foreground sm:text-xl">{description}</p>
        )}
      </div>
    </header>
  );
}
