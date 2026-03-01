import Link from "next/link";

const productLinks = [
  { label: "Portfolio & sites", href: "#" },
  { label: "Energy data & analytics", href: "#" },
  { label: "Billing & invoicing", href: "#" },
  { label: "Customer platform", href: "#" },
  { label: "O&M & alerts", href: "#" },
  { label: "Integrations", href: "#" },
];

const solutionsLinks = [
  { label: "Asset managers", href: "#" },
  { label: "O&M providers", href: "#" },
  { label: "By portfolio size", href: "#" },
];

const resourcesLinks = [
  { label: "Blog", href: "#" },
  { label: "Help center", href: "#" },
  { label: "Contact", href: "#" },
];

const companyLinks = [
  { label: "About", href: "#" },
  { label: "Careers", href: "#" },
  { label: "Contact us", href: "#" },
];

function FooterColumn({
  title,
  links,
}: {
  title: string;
  links: { label: string; href: string }[];
}) {
  return (
    <div>
      <h3 className="mb-4 text-sm font-semibold text-neutral-900">{title}</h3>
      <ul className="space-y-3">
        {links.map((item) => (
          <li key={item.label}>
            <Link
              href={item.href}
              className="text-sm text-neutral-600 hover:text-neutral-900"
            >
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Footer() {
  return (
    <footer className="border-t border-neutral-200 bg-neutral-50">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-4 lg:gap-12">
          <FooterColumn title="Product" links={productLinks} />
          <FooterColumn title="Solutions" links={solutionsLinks} />
          <FooterColumn title="Resources" links={resourcesLinks} />
          <FooterColumn title="Company" links={companyLinks} />
        </div>
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-neutral-200 pt-8 md:flex-row">
          <p className="text-sm text-neutral-500">
            © {new Date().getFullYear()} Metris. All rights reserved.
          </p>
          <div className="flex gap-6">
            <Link href="#" className="text-sm text-neutral-500 hover:text-neutral-700">
              Terms of use
            </Link>
            <Link href="#" className="text-sm text-neutral-500 hover:text-neutral-700">
              Privacy policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
