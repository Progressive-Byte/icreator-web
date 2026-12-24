"use client";

import { refreshServices } from "@/app/admin/(panel)/services/actions";
import { RecordList } from "@/components/admin/RecordList";
import { deleteAdminService, listAdminServices, updateAdminService } from "@/lib/api/admin";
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
          {service.cardImage || service.art ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={service.cardImage || service.art}
              alt=""
              draggable={false}
              className={cn(
                "h-full w-full",
                service.cardImage ? "object-cover" : "object-contain p-1 mix-blend-screen",
              )}
            />
          ) : null}
        </span>
      )}
      detail={(service) => service.shortTitle}
    />
  );
}
