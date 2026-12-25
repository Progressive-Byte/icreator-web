import { defaultContactPageContent } from "./contact-page-content";
import { services } from "./services";

/** Choices of an enquiry form that is not given managed ones. */
export const { topics: contactIntents, timeframes: contactTimeframes } =
  defaultContactPageContent.form;

export const contactServiceOptions = [...services.map((service) => service.title), "Not sure yet"];
