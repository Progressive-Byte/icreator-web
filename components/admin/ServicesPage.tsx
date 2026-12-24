"use client";

import { refreshServices } from "@/app/admin/(panel)/services/actions";
import { RecordList } from "@/components/admin/RecordList";
import {
  deleteAdminService,
  listAdminServices,
  loadDefaultServices,
  updateAdminService,
} from "@/lib/api/admin";
import { serviceCover } from "@/lib/content/services-content";
import { cn } from "@/lib/utils";
import type { ServiceRecord } from "@/types";

export function ServicesPage() {
  return (
    <RecordList<ServiceRecord>
      title="Services"
      description="The services you offer. Click one to edit its card and page."
      noun="service"
      basePath="/admin/services"
      load={listAdminServices}
      remove={deleteAdminService}
      saveOrder={(id, order) => updateAdminService(id, { order })}
      refresh={refreshServices}
      thumb={(service) => (
        <span className="size-14 shrink-0 overflow-hidden rounded-lg bg-[#05070C]">
          {serviceCover(service) || service.art ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={serviceCover(service)?.src ?? service.art}
              alt=""
              draggable={false}
              className={cn(
                "h-full w-full",
                serviceCover(service) ? "object-cover" : "object-contain p-1 mix-blend-screen",
              )}
            />
          ) : null}
        </span>
      )}
      detail={(service) => service.shortTitle}
      starter={{
        text: "The site is showing its built-in services. Load them here to edit them. Nothing changes on the site until you save a change.",
        button: "Load the current services",
        run: loadDefaultServices,
      }}
    />
  );
}
