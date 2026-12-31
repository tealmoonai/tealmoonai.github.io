import { OnThisPage } from "@/components/on-this-page"
import { PageIntro } from "@/components/page-intro"
import type { LegalDocument } from "@/content/legal"
import { contactEmail } from "@/content/site"

/** Shared by the privacy policy and the terms of use. */
export function LegalPage({ document }: { document: LegalDocument }) {
  return (
    <>
      <PageIntro
        title={document.title}
        description={`Last updated: ${document.updated}`}
      />
      <div className="shell grid grid-cols-1 gap-14 py-16 lg:grid-cols-[17rem_1fr] lg:gap-20 lg:py-20">
        <OnThisPage items={document.sections} />
        <article className="max-w-prose min-w-0 leading-relaxed text-foreground/85">
          <p>{document.intro}</p>
          {document.sections.map((section) => (
            <section key={section.id} id={section.id} className="mt-9">
              <h2 className="mb-2 title-item text-foreground">
                {section.title}
              </h2>
              {section.before && <p>{section.before}</p>}
              {section.list && (
                <ul className="my-4 list-disc space-y-3 pl-5 marker:text-moon">
                  {section.list.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              )}
              {section.after && <p>{section.after}</p>}
            </section>
          ))}
          <p className="mt-4">
            Contact:{" "}
            <a href={`mailto:${contactEmail}`} className="text-link">
              {contactEmail}
            </a>
          </p>
        </article>
      </div>
    </>
  )
}
