import "server-only";

import { cacheLife, cacheTag } from "next/cache";
import { getServices, isApiUnavailable } from "@/lib/api";
import {
  normalizeServiceRecords,
  toServiceDetail,
  toServiceEntries,
  toServiceOptions,
} from "@/lib/content/services-content";
import type { ServiceDetail, ServiceEntry, ServiceRecord } from "@/types";

/**
 * Service records come from the API and are cached ("use cache") like projects, falling back to
 * the bundled defaults when the API is unreachable or returns nothing usable.
 */
async function loadServices(): Promise<ServiceRecord[]> {
  "use cache";
  cacheLife("minutes");
  cacheTag("services");

  try {
    const response: unknown = await getServices();

    if (Array.isArray(response)) {
      return normalizeServiceRecords(response);
    }

    console.error("The API returned no usable services; using the bundled defaults.");
  } catch (error) {
    if (isApiUnavailable(error)) {
      console.warn("The API is unavailable; using the bundled services fallback.");
    } else {
      console.error("Failed to load services from the API; using the bundled fallback.", error);
    }
  }

  return normalizeServiceRecords(undefined);
}

export async function getServiceRecords(): Promise<ServiceRecord[]> {
  return loadServices();
}

export async function getServiceEntries(): Promise<ServiceEntry[]> {
  return toServiceEntries(await loadServices());
}

export async function getServicePageData(slug: string): Promise<{
  entry: ServiceEntry;
  detail: ServiceDetail;
  entries: ServiceEntry[];
  serviceOptions: string[];
} | null> {
  const records = await loadServices();
  const record = records.find((item) => item.slug === slug);

  if (!record) {
    return null;
  }

  const entries = toServiceEntries(records);
  const entry = entries.find((item) => item.id === slug);

  if (!entry) {
    return null;
  }

  return {
    entry,
    detail: toServiceDetail(record),
    entries,
    serviceOptions: toServiceOptions(entries),
  };
}
