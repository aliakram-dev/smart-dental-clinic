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

/** Title banner for inner pages: breadcrumb, serif H1 and intro. Optional portrait photo on desktop only. */
export default function PageHeader({ eyebrow, heading, intro, image }: Props) {
  const homeLabel = navLinks.find((l) => l.href === routes.home)?.label;

  return (
    <section aria-labelledby="page-title" className="border-b border-ink/10">
      <div
        className={`${container} grid items-center gap-10 py-10 md:py-16 lg:py-20 ${image ? "lg:grid-cols-12 lg:gap-16" : ""}`}
      >
        <div className={image ? "lg:col-span-7" : "max-w-3xl"}>
          <nav aria-label={navbar.breadcrumbLabel}>
            <ol className="flex items-center gap-1.5 text-sm text-muted">
              <li>
                <Link href={routes.home} className="inline-flex min-h-6 items-center rounded hover:text-primary">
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
          <h1
            id="page-title"
            className="mt-6 font-serif text-[2.5rem] leading-[1.05] font-normal tracking-[-0.02em] text-ink sm:text-5xl lg:text-6xl"
          >
            {heading}
          </h1>
          <p className="mt-5 max-w-2xl text-base text-muted md:text-lg">{intro}</p>
        </div>

        {image && (
          <Image
            src={image.src}
            width={image.width}
            height={image.height}
            alt={image.alt}
            preload // above the fold on desktop
            sizes="(min-width: 1024px) 480px, 0px"
            className="hidden aspect-[4/5] max-h-[520px] w-full rounded-3xl object-cover object-[50%_35%] lg:col-span-5 lg:block"
          />
        )}
      </div>
    </section>
  );
}
