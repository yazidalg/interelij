import * as React from "react";
import { cn } from "@/lib/utils";

export interface Feature {
  id: string;
  title: string;
  description: React.ReactNode;
  /** The picture on top of the card: an image or a small drawn scene. */
  visual: React.ReactNode;
  /** A line under the description, e.g. a source or a tag. */
  meta?: React.ReactNode;
}

interface FeatureSectionsProps {
  heading: React.ReactNode;
  subheading?: React.ReactNode;
  features: Feature[];
  headingId?: string;
  className?: string;
}

/** A centred heading over a row of feature cards, each a picture, a title and a line of copy. */
export default function FeatureSections({ heading, subheading, features, headingId, className }: FeatureSectionsProps) {
  return (
    <div className={cn("w-full", className)}>
      <div className="mx-auto mb-12 max-w-2xl text-center max-sm:mb-8">
        <h2 id={headingId}>{heading}</h2>
        {subheading && <p className="mt-4 text-[17px] leading-relaxed text-muted-foreground">{subheading}</p>}
      </div>

      <ul className="m-0 grid list-none grid-cols-1 gap-x-6 gap-y-10 p-0 sm:grid-cols-2 xl:grid-cols-4">
        {features.map((f) => (
          <li key={f.id} className="group flex flex-col transition duration-300 hover:-translate-y-0.5">
            <div className="overflow-hidden rounded-xl">{f.visual}</div>
            <h3 className="mt-4 text-[17px] font-medium leading-snug text-foreground">{f.title}</h3>
            <p className="mt-1 text-[15px] leading-relaxed text-muted-foreground">{f.description}</p>
            {f.meta && <div className="mt-3 text-[13px] text-muted-foreground">{f.meta}</div>}
          </li>
        ))}
      </ul>
    </div>
  );
}
