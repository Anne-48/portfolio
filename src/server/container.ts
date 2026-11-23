import "server-only";
import type { ProjectRepository } from "@/server/ports/projects";
import { SqliteProjectRepository } from "@/server/adapters/sqlite/projects";
import { openReadonly } from "@/server/adapters/sqlite/client";
import { MariadbAnalyticsTracker } from "@/server/adapters/mariadb/analytics";
import { getPool } from "@/server/adapters/mariadb/client";
import { SmtpContactMailer } from "@/server/adapters/smtp/mailer";
import { TurnstileVerifier } from "@/server/adapters/turnstile/verifier";
import { makeTrackAnalytics } from "@/server/core/use-cases/track-analytics";
import { makeExploreProjects } from "@/server/core/use-cases/explore-projects";
import { makeSendContactMessage } from "@/server/core/use-cases/send-contact-message";

// content: projects from sqlite
const projectRepository: ProjectRepository = new SqliteProjectRepository(
  openReadonly(),
);

const exploreProjects = makeExploreProjects(projectRepository);

// analytics: events in mariadb, validated by the use case
const analyticsTracker = new MariadbAnalyticsTracker(getPool);
const trackAnalytics = makeTrackAnalytics(analyticsTracker, projectRepository);

// contact: turnstile captcha and smtp delivery
const sendContactMessage = makeSendContactMessage(
  new TurnstileVerifier(),
  new SmtpContactMailer(),
);

export {
  exploreProjects,
  projectRepository,
  sendContactMessage,
  trackAnalytics,
};
