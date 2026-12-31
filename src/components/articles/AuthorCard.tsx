import { siteConfig } from "@/lib/site-config";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import PortraitImage from "@/components/PortraitImage";

interface AuthorCardProps {
  biography: string;
  name?: string;
  image?: string;
  profilePath?: string;
  profileLabel?: string;
}

export default function AuthorCard({
  biography,
  name = siteConfig.name,
  image = "/images/personal/scott-portrait.webp",
  profilePath = "/about/",
  profileLabel = "More About My Background",
}: AuthorCardProps) {
  return (
    <aside className="mt-12 border-t border-forest/15 pt-8">
      <div className="flex flex-col items-start gap-5 rounded-xl bg-cream p-6 sm:flex-row sm:items-center sm:p-8">
        <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-full">
          <PortraitImage
            src={image}
            alt={name}
            fill
            sizes="96px"
            className="object-cover object-[center_15%]"
          />
        </div>

        <div>
          <p className="section-label mb-2">About the Author</p>

          <h2 className="text-2xl">{name}</h2>

          <p className="mt-3 text-sm leading-relaxed text-charcoal/80">
            {biography}
          </p>

          <Link
            href={profilePath}
            className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-forest hover:text-sage"
          >
            {profileLabel}
            <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </aside>
  );
}
