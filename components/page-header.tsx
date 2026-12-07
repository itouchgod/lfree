interface PageHeaderProps {
  title: string;
  description?: string;
}

export function PageHeader({ title, description }: PageHeaderProps) {
  return (
    <header className="container pb-7 pt-10 sm:pb-8 sm:pt-12">
      <div className="max-w-3xl space-y-2.5">
        <h1 className="text-[2.25rem] leading-tight font-semibold tracking-tight sm:text-[2.75rem]">{title}</h1>
        {description && (
          <p className="text-base leading-relaxed text-muted-foreground sm:text-lg">{description}</p>
        )}
      </div>
    </header>
  );
}
