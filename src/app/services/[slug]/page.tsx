import { ArrowIcon } from "@/components/ui/arrow-icon";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { DetailShell } from "@/components/details/detail-shell";
import { ActionLink } from "@/components/ui/action";
import { FaqItem } from "@/components/ui/faq-item";
import { services } from "@/data/services";
import { getService } from "@/data/service-details";
import { pageMetadata } from "@/lib/seo";
import styles from "@/components/details/service-detail.module.css";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return services.map(({ id }) => ({ slug: id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const service = getService((await params).slug);
  if (!service) return { title: "Service not found" };
  return pageMetadata({
    title: `${service.title} in Houston & Southeast Texas`,
    description: service.summary,
    path: `/services/${service.id}`,
  });
}

export default async function ServicePage({ params }: Props) {
  const service = getService((await params).slug);
  if (!service) notFound();

  return (
    <DetailShell template="properties" darkHeader>
      <div className={styles.page}>
        <section className={styles.hero} aria-labelledby="service-heading">
          <div className={styles.heroCopy}>
            <nav className={styles.breadcrumbs} aria-label="Breadcrumb">
              <Link href="/">Home</Link>
              <span aria-hidden="true">/</span>
              <span aria-current="page">{service.label}</span>
            </nav>
            <span className={styles.eyebrow}>{service.label}</span>
            <h1 id="service-heading">{service.headline}</h1>
            <p>{service.summary}</p>
            <ActionLink href="/contact" onDark>
              {service.action}
            </ActionLink>
          </div>
          <div className={styles.heroImage}>
            <Image
              src={service.image}
              alt={service.imageAlt}
              fill
              sizes="(max-width: 767px) 100vw, 50vw"
              priority
            />
            <div className={styles.imageCaption}>
              Local insight.
              <br />A broader perspective.
            </div>
          </div>
        </section>

        <section
          className={styles.introduction}
          aria-labelledby="service-introduction"
        >
          <div>
            <span className={styles.eyebrow}>Your CRE advisors</span>
            <h2 id="service-introduction">{service.introduction}</h2>
          </div>
          <div className={styles.prose}>
            {service.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            <ul className={styles.focus}>
              {service.focus.map((item) => (
                <li key={item}>
                  <ArrowIcon />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className={styles.process} aria-labelledby="service-process">
          <div className={styles.processVisual}>
            <Image
              src={service.secondaryImage}
              alt={service.secondaryImageAlt}
              width={900}
              height={1125}
              sizes="(max-width: 767px) 100vw, 44vw"
            />
            <p>
              Relationships that move
              <br />
              your plans forward.
            </p>
          </div>
          <div className={styles.processContent}>
            <span className={styles.eyebrow}>Our approach</span>
            <h2 id="service-process">
              A clear process.
              <br />
              An informed next step.
            </h2>
            <ol className={styles.steps}>
              {service.process.map((step, index) => (
                <li key={step.title}>
                  <span className={styles.number} aria-hidden="true">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h3>{step.title}</h3>
                    <p>{step.description}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className={styles.enquiry} aria-labelledby="service-enquiry">
          <div>
            <span className={styles.eyebrow}>Let’s talk about your plans</span>
            <h2 id="service-enquiry">
              The next move
              <br />
              starts with a conversation.
            </h2>
          </div>
          <div>
            <p>
              Tell us what you have in mind. Our team will help you explore the
              options and identify a practical way forward.
            </p>
            <ActionLink href="/contact">{service.action}</ActionLink>
          </div>
        </section>

        <section className={styles.faq} aria-labelledby="service-faq">
          <div className={styles.faqHeading}>
            <span className={styles.eyebrow}>FAQ</span>
            <h2 id="service-faq">
              Your questions
              <br />
              answered
            </h2>
            <p>A few things to know before your next move.</p>
            <div className={styles.faqContact}>
              <h3>Still have questions?</h3>
              <ActionLink href="/contact">Get in touch</ActionLink>
            </div>
          </div>
          <div>
            {service.faqs.map((faq) => (
              <FaqItem key={faq.question} {...faq} />
            ))}
          </div>
        </section>

        <nav
          className={styles.otherServices}
          aria-label="Explore other services"
        >
          <span className={styles.eyebrow}>More ways we can help</span>
          <div>
            {services
              .filter(({ id }) => id !== service.id)
              .map((item) => (
                <Link key={item.id} href={`/services/${item.id}`}>
                  <span>{item.title}</span>
                  <span aria-hidden="true">
                    <ArrowIcon />
                  </span>
                </Link>
              ))}
          </div>
        </nav>
      </div>
    </DetailShell>
  );
}
