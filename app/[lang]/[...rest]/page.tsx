import { notFound } from "next/navigation";

/** Every address without a page: shows ../not-found.tsx in the language of the address. */
export default function UnknownPage() {
  notFound();
}
