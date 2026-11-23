"use client";

import Link from "next/link";
import type { ComponentProps } from "react";
import {
  trackLinkClick,
  trackProjectClick,
  trackTagClick,
} from "@/app/[locale]/analytics/analytics";
import type {
  LinkTarget,
  ProjectLink,
  TagOrigin,
} from "@/server/core/domain/analytics-rules";

type TrackEvent =
  | { type: "link"; target: LinkTarget }
  | { type: "project"; slug: string; link: ProjectLink }
  | { type: "tag"; tag: string; origin: TagOrigin };

function send(event: TrackEvent) {
  const task =
    event.type === "link"
      ? trackLinkClick(event.target)
      : event.type === "project"
        ? trackProjectClick(event.slug, event.link)
        : trackTagClick(event.tag, event.origin);

  // fire and forget, a failed count must not affect the click
  task.catch(() => {});
}

type TrackedLinkProps = Omit<ComponentProps<"a">, "href" | "ref"> & {
  href: string;
  event: TrackEvent;
};

// a link that counts its click, internal links keep the next router
function TrackedLink({ event, href, children, ...rest }: TrackedLinkProps) {
  const handleClick = () => send(event);

  if (href.startsWith("/")) {
    return (
      <Link href={href} onClick={handleClick} {...rest}>
        {children}
      </Link>
    );
  }

  return (
    // auxclick is the middle button, which also opens the link
    <a href={href} onClick={handleClick} onAuxClick={handleClick} {...rest}>
      {children}
    </a>
  );
}

export { TrackedLink };
export type { TrackEvent };
