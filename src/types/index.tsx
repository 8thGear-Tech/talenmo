export interface NavItem {
  label: string;
  href: string;
}

export interface StatItem {
  icon: string;
  title: string;
  description: string;
}

export interface ServiceCard {
  title: string;
  description: string;
}

export interface WhyChooseItem {
  text: string;
}

export interface IndustryItem {
  icon: string;
  title: string;
  description: string;
}

export interface FooterLink {
  label: string;
  href: string;
}

export interface FooterSection {
  title: string;
  links: FooterLink[];
}