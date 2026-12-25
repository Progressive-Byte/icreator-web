import "server-only";

import { localize } from "@/lib/i18n/server";
import * as about from "./about";
import * as logos from "./client-logos";
import * as contactPage from "./contact-page";
import * as homepage from "./homepage";
import * as howWeWork from "./how-we-work";
import * as prefooter from "./prefooter";
import * as projects from "./projects";
import * as services from "./services";
import * as servicesPage from "./services-page";
import * as showcases from "./showcases";

/**
 * What the public pages read: the content of ./*.ts in the language of the page. Route handlers
 * (such as the sitemap) have no page language and import from those files directly.
 */
const localized =
  <Args extends unknown[], T>(load: (...args: Args) => Promise<T>) =>
  async (...args: Args): Promise<T> =>
    localize(await load(...args));

export const getAboutContent = localized(about.getAboutContent);
export const getClientLogos = logos.getClientLogos;
export const getContactPageContent = localized(contactPage.getContactPageContent);
export const getHomepageContent = localized(homepage.getHomepageContent);
export const getHowWeWorkContent = localized(howWeWork.getHowWeWorkContent);
export const getPrefooterContent = localized(prefooter.getPrefooterContent);
export const getAllProjects = localized(projects.getAllProjects);
export const getProjectBySlug = localized(projects.getProjectBySlug);
export const getServiceEntries = localized(services.getServiceEntries);
export const getServicePageData = localized(services.getServicePageData);
export const getServicesPageContent = localized(servicesPage.getServicesPageContent);
export const getShowcasesContent = localized(showcases.getShowcasesContent);
