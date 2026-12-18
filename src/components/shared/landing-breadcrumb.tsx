import { BreadcrumbTrail } from "@/components/shared/breadcrumb-trail";

/**
 * The breadcrumb row for a landing hero. Server only: the trail checks the app directory on disk.
 * Render it in a server page and pass it to LandingHero as `breadcrumb`.
 */
export function landingBreadcrumb(path: string, current: string): React.JSX.Element {
  return <BreadcrumbTrail path={path} current={current} withJsonLd />;
}
