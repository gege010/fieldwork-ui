import type { ReactNode as Node } from "react";
import { Avatar } from "./Avatar.js";
/** People behind the work: photo or initials, role and one line. */
export function Team({
  title,
  people,
}: {
  title: string;
  people: {
    name: string;
    role: string;
    bio?: Node;
    photo?: string;
    href?: string;
  }[];
}) {
  return (
    <section className="ul-team">
      <h2>{title}</h2>
      <ul>
        {people.map((p) => (
          <li key={p.name}>
            {p.photo ? (
              <img src={p.photo} alt="" />
            ) : (
              <span aria-hidden="true">
                <Avatar name={p.name} />
              </span>
            )}
            <div>
              {p.href ? (
                <a href={p.href}>{p.name}</a>
              ) : (
                <strong>{p.name}</strong>
              )}
              <small>{p.role}</small>
              {p.bio && <p>{p.bio}</p>}
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
