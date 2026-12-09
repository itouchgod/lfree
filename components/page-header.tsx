interface PageHeaderProps {
  title: string;
  description?: string;
}

export function PageHeader({ title, description }: PageHeaderProps) {
  return (
    <header className="container pb-8 pt-11 sm:pb-10 sm:pt-16">
      <div className="max-w-4xl space-y-3">
        <h1 className="display-title text-[clamp(2.25rem,4.2vw,3.5rem)]">{title}</h1>
        {description && (
          <p className="max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">{description}</p>
        )}
      </div>
    </header>
  );
}
