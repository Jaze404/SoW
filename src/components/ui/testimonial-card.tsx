"use client";

import { cn } from "@/lib/utils";
import { Avatar, AvatarImage } from "@/components/ui/avatar";

export interface TestimonialAuthor {
  name: string;
  handle: string;
  avatar: string;
}

export interface TestimonialCardProps {
  author: TestimonialAuthor;
  text: string;
  href?: string;
  className?: string;
}

export function TestimonialCard({ author, text, href, className }: TestimonialCardProps) {
  const CardComponent = (href ? "a" : "div") as "a" | "div";

  return (
    <CardComponent
      {...(href ? { href, target: "_blank", rel: "noreferrer" } : {})}
      className={cn(
        "flex max-w-[320px] flex-col rounded-2xl border border-white/10",
        "bg-[#0a0a0a] p-4 text-start text-white transition-colors duration-300 sm:p-6",
        "hover:bg-[#111111] hover:border-white/20",
        className,
      )}
    >
      <div className="flex items-center gap-3">
        <Avatar className="h-12 w-12">
          <AvatarImage src={author.avatar} alt={author.name} />
        </Avatar>
        <div className="flex flex-col items-start">
          <h3 className="text-base font-semibold text-white">{author.name}</h3>
          <p className="text-sm text-white/60">{author.handle}</p>
        </div>
      </div>
      <p className="mt-4 text-sm text-white/90 sm:text-base leading-relaxed">&ldquo;{text}&rdquo;</p>
    </CardComponent>
  );
}

