import React from 'react';
import './Button.css';

const Button = ({ children, onClick, type = 'button', variant = 'primary', href, className = '', target }) => {
  const baseClass = `btn btn-${variant} ${className}`;
  
  if (href) {
    if (href.startsWith('http') || href.startsWith('tel:') || href.startsWith('mailto:')) {
      return (
        <a href={href} className={baseClass} target={target || '_self'} rel="noopener noreferrer">
          {children}
        </a>
      );
    }
    // We can use a standard link or react-router-dom Link if needed,
    // but a standard a-tag works perfectly and keeps code robust.
    return (
      <a href={href} className={baseClass}>
        {children}
      </a>
    );
  }

  return (
    <button type={type} onClick={onClick} className={baseClass}>
      {children}
    </button>
  );
};

export default Button;
