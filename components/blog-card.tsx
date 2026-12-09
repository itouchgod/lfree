import { ArrowUpRight } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { formatDate } from "@/lib/utils";
import type { ContentItem } from "@/lib/content";

interface BlogCardProps {
  post: ContentItem;
}

export function BlogCard({ post }: BlogCardProps) {
  return (
    <Link href={`/blog/${post.slug}`} className="group grid gap-4 border-t border-border py-7 last:border-b sm:grid-cols-[9rem_minmax(0,1fr)_auto] sm:items-start sm:py-9">
          <p className="text-sm text-muted-foreground sm:pt-1">
            {formatDate(post.frontmatter.date)}
            {post.frontmatter.category && (
              <span className="block sm:mt-1">
                {post.frontmatter.category}
              </span>
            )}
          </p>
          <div>
            <h2 className="text-2xl font-semibold tracking-[-0.03em] transition-colors group-hover:text-primary sm:text-3xl">
              {post.frontmatter.title}
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
            {post.frontmatter.description}
          </p>
          </div>
          <ArrowUpRight className="hidden size-5 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary sm:block" aria-hidden />
    </Link>
  );
}
