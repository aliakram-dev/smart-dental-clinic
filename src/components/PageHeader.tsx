import Image from "next/image";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { navbar, navLinks, routes } from "@/data/clinic";
import { container } from "./ui";

type Props = {
  eyebrow: string;
  heading: string;
  intro: string;
  image?: { src: string; width: number; height: number; alt: string };
};

/** Title banner for inner pages: breadcrumb, H1 and intro. Optional photo on desktop only. */
export default function PageHeader({ eyebrow, heading, intro, image }: Props) {
  const homeLabel = navLinks.find((l) => l.href === routes.home)?.label;

  return (
    <section aria-labelledby="page-title" className="bg-soft">
      <div className={`${container} grid items-center gap-10 py-10 md:py-14 ${image ? "lg:grid-cols-2 lg:py-16" : ""}`}>
        <div>
          <nav aria-label={navbar.breadcrumbLabel}>
            <ol className="flex items-center gap-1 text-sm text-muted">
              <li>
                <Link href={routes.home} className="rounded hover:text-primary">
                  {homeLabel}
                </Link>
              </li>
              <li aria-hidden>
                <ChevronRight className="size-4" />
              </li>
              <li aria-current="page" className="font-medium text-ink">
                {eyebrow}
              </li>
            </ol>
          </nav>
          <h1 id="page-title" className="mt-4 text-3xl font-bold tracking-tight text-ink sm:text-4xl lg:text-5xl">
            {heading}
          </h1>
          <p className="mt-4 max-w-2xl text-base text-muted md:text-lg">{intro}</p>
        </div>

        {image && (
          <Image
            src={image.src}
            width={image.width}
            height={image.height}
            alt={image.alt}
            preload // above the fold on desktop
            sizes="(min-width: 1024px) 560px, 0px"
            className="hidden aspect-[16/10] w-full rounded-2xl object-cover object-[50%_30%] shadow-lg shadow-slate-900/10 lg:block"
          />
        )}
      </div>
    </section>
  );
}
