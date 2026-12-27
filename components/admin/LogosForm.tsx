"use client";

import { refreshLogos } from "@/app/admin/(panel)/logos/actions";
import { EditorForm, Section } from "@/components/admin/editor/EditorForm";
import { LoadRecord } from "@/components/admin/editor/LoadRecord";
import { ManagedElsewhere } from "@/components/admin/editor/ManagedElsewhere";
import { PreviewFrame } from "@/components/admin/editor/preview";
import { useEditor } from "@/components/admin/editor/useEditor";
import { LogoGrid } from "@/components/admin/LogoGrid";
import { Marquee } from "@/components/ui/Marquee";
import { getAdminClientLogos, updateAdminClientLogos } from "@/lib/api/admin";
import { logoRows } from "@/lib/content/client-logos";
import type { ClientLogo, ClientLogosRecord } from "@/types";

const sections = [{ id: "logos", label: "Partner logos" }] as const;

export function LogosForm() {
  return (
    <LoadRecord load={getAdminClientLogos}>
      {(record) => <LogosEditor record={record} />}
    </LoadRecord>
  );
}

function LogosEditor({ record }: { record: ClientLogosRecord }) {
  const { form, setForm, editor, uploadHandlers } = useEditor({
    initial: record.content,
    updatedAt: record.updatedAt,
    validate: () => null,
    save: async ({ logos }) => {
      const saved = await updateAdminClientLogos({
        logos: logos.map((logo) => ({ ...logo, name: logo.name.trim() })),
      });
      return { form: saved.content, updatedAt: saved.updatedAt };
    },
    refresh: refreshLogos,
    chinese: false,
  });

  return (
    <EditorForm
      title="Partner logos"
      sections={sections}
      editor={editor}
      preview={() => <LogosPreview logos={form.logos} />}
    >
      <Section
        id="logos"
        title="Partner logos"
        description="The moving logos on the homepage and the About page. A change here updates both."
      >
        <LogoGrid logos={form.logos} onChange={(logos) => setForm({ logos })} {...uploadHandlers} />
        <ManagedElsewhere
          links={[
            { href: "/admin/homepage", label: "Homepage" },
            { href: "/admin/about", label: "About" },
          ]}
        >
          Each page has its own heading and button. Edit them in the Partners tab of
        </ManagedElsewhere>
      </Section>
    </EditorForm>
  );
}

/** The same rows as on the site. */
function LogosPreview({ logos }: { logos: ClientLogo[] }) {
  const rows = logoRows(logos);

  return (
    <PreviewFrame>
      <div className="flex flex-col gap-4 rounded-xl bg-white py-8">
        {rows.length === 0 ? (
          <p className="px-4 text-center text-[11px] text-ink-soft">
            Without logos, only the heading and the button are shown.
          </p>
        ) : null}
        {rows.map((row, index) => (
          <Marquee
            key={index}
            speed={30}
            gap={24}
            fade={12}
            pauseOnHover={false}
            direction={index % 2 === 1 ? "right" : "left"}
          >
            {row.map((logo, i) => (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                key={i}
                src={logo.src}
                alt=""
                className="h-6 w-auto max-w-[90px] shrink-0 object-contain"
              />
            ))}
          </Marquee>
        ))}
      </div>
    </PreviewFrame>
  );
}
