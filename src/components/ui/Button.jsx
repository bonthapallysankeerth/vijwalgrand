import './Button.css';

function Button({
  children,
  variant = 'outline',
  href,
  onClick,
  type = 'button',
  className = '',
  ...props
}) {
  const classes = `btn btn--${variant} ${className}`.trim();

  if (href) {
    return (
      <a href={href} className={classes} {...props}>
        {children}
      </a>
    );
  }

  return (
    <button type={type} className={classes} onClick={onClick} {...props}>
      {children}
    </button>
  );
}

export default Button;
