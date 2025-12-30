"use client";

import { usePathname } from "next/navigation";
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink } from "../ui/breadcrumb";

const PageHeader = ({ title, className = "", showCurrent = true }) => {
  const pathname = usePathname();

  const generateBreadcrumbs = () => {
    const segments = pathname.split("/").filter(Boolean);
    const breadcrumbs = [];

    let currentPath = "";
    segments.forEach((segment) => {
      currentPath += `/${segment}`;
      const label = segment
        .split("-")
        .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
        .join(" ");
      breadcrumbs.push({ label, href: currentPath });
    });

    return breadcrumbs;
  };

  const allBreadcrumbs = generateBreadcrumbs();
  const breadcrumbs = showCurrent
    ? allBreadcrumbs
    : allBreadcrumbs.slice(0, -1);

  return (
    <div className={className}>
      <h3 className="text-xs leading-none font-semibold tracking-[0.02em] text-neutral-500">
        <Breadcrumb className="flex gap-2">
          {breadcrumbs.map((crumb, index) => (
            <span key={crumb.href} className="flex items-center gap-2">
              {index > 0 && <span>/</span>}
              <BreadcrumbItem>
                <BreadcrumbLink href={crumb.href}>{crumb.label}</BreadcrumbLink>
              </BreadcrumbItem>
            </span>
          ))}
        </Breadcrumb>
      </h3>

      <h2 className="text-neutral-1100 mt-2 text-2xl leading-none font-semibold">
        {title}
      </h2>
    </div>
  );
};

export default PageHeader;
