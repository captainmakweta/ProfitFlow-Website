export interface NavItem {
  labelKey: string;
  href: string;
}

export interface FooterLink {
  labelKey: string;
  href: string;
}

export interface FooterGroup {
  titleKey: string;
  links: FooterLink[];
}
