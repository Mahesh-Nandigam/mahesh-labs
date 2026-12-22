"use client";
import { NewsletterIcon } from "./navigation-icons";
import { NewsletterForm } from "./newsletter-form";
import { useNewsletter } from "./newsletter-provider";

export function NewsletterSignup({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  const { subscribed, markSubscribed } = useNewsletter();
  return (
    <section id="newsletter" className="newsletter-section panel wrap hue-green">
      <div className="newsletter-layout">
        <div className="newsletter-copy">
          <NewsletterIcon />
          <div>
            <h2>{title}</h2>
            <p>{description}</p>
          </div>
        </div>
        <NewsletterForm
          compact
          subscribed={subscribed}
          onSubscribed={markSubscribed}
        />
      </div>
    </section>
  );
}
