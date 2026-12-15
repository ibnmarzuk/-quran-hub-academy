import React from 'react';
import { PageRoute } from '../types';
import { hrefFor } from '../lib/router';

interface LinkProps extends Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, 'href'> {
  to: PageRoute;
}

/** Real <a href="#/..."> so links are crawlable, middle-clickable and keyboard friendly. */
export const Link: React.FC<LinkProps> = ({ to, children, ...rest }) => (
  <a href={hrefFor(to)} {...rest}>
    {children}
  </a>
);
