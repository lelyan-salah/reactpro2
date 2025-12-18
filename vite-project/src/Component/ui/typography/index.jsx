import clsx from "clsx";

export const H1 = ({ children, className }) => <h1 className={clsx("font-poppins text-4xl md:text-4xl lg:text-5xl font-bold leading-tight text-balance", className)}>{children}</h1>;

export const H2 = ({ children, className }) => <h2 className={clsx("font-poppins text-3xl md:text-4xl font-semibold leading-snug text-primary", className)}>{children}</h2>;

export const H3 = ({ children, className }) => <h3 className={clsx("font-poppins text-2xl font-semibold text-primary", className)}>{children}</h3>;

export const H4 = ({ children, className }) => <h4 className={clsx("font-poppins text-xl font-semibold text-primary", className)}>{children}</h4>;

export const H5 = ({ children, className }) => <h5 className={clsx("font-poppins text-lg font-semibold", className)}>{children}</h5>;

export const Body = ({ children, className }) => <p className={clsx("font-poppins text-base font-normal text-text1", className)}>{children}</p>;

export const Body2 = ({ children, className }) => <p className={clsx("font-poppins text-base font-light leading-relaxed text-text1", className)}>{children}</p>;

export const Small = ({ children, className }) => <span className={clsx("font-poppins text-sm font-normal text-text1", className)}>{children}</span>;

export const Caption = ({ children, className }) => <span className={clsx("font-poppins text-xs text-text1", className)}>{children}</span>;
