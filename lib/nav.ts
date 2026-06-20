export type NavLinkItem = {
  href: string;
  label: string;
  authRequired?: boolean;
};

export function resolveNavHref(link: NavLinkItem, isLoggedIn: boolean): string {
  if (link.authRequired && !isLoggedIn) {
    return `/login?redirect=${encodeURIComponent(link.href)}`;
  }
  return link.href;
}
