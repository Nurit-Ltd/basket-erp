const PageHeader = ({ subtitle, title, className = "" }) => {
  return (
    <div className={className}>
      {subtitle && (
        <h3 className="text-xs leading-none font-semibold text-neutral-500">
          {subtitle}
        </h3>
      )}
      <h2 className="text-neutral-1100 mt-2 text-2xl leading-none font-semibold">
        {title}
      </h2>
    </div>
  );
};

export default PageHeader;
