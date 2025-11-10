import { siteUrl } from './constans';

export const checkVisitSiteUrl = (url = siteUrl) => cy.visit(url);
export const getRandomUserId = () => Math.floor(Math.random() * 10) + 1;
