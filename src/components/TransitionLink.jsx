import React from "react";
import { Link } from "react-router-dom";

export default function TransitionLink({ to, children, ...props }) {
  return <Link to={to} viewTransition {...props}>{children}</Link>;
}
