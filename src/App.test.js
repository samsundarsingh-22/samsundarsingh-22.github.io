import { fireEvent, render, screen, within } from "@testing-library/react";
import App from "./App";
import pages from "./pages.json";

beforeAll(() => {
  window.scrollTo = jest.fn();
  window.HTMLElement.prototype.scrollIntoView = jest.fn();
});

test.each(Object.entries(pages))("%s has a working entry point and CV", (path, name) => {
  window.history.replaceState({}, "", path === "/" ? path : path + "/");
  render(<App />);
  expect(screen.getByRole("heading", { level: 1 })).toBeVisible();
  expect(screen.getByRole("link", { name, current: "page" })).toBeVisible();
  expect(screen.getAllByText("Download CV")[0]).toHaveAttribute("href", "/Sam_Sundar_Singh_CV.pdf");
});

test.each(["/", "/contact/", "/gallery/"])("%s includes both social accounts", path => {
  window.history.replaceState({}, "", path);
  render(<App />);
  expect(screen.getByRole("link", {name: "YouTube"})).toHaveAttribute("href", "https://www.youtube.com/@SSSVlogsSam");
  expect(screen.getByRole("link", {name: "Instagram"})).toHaveAttribute("href", "https://www.instagram.com/samsundarsingh_22/");
});

test("the gallery links to text-only certificates with no scans or verification links", () => {
  window.history.replaceState({}, "", "/gallery/");
  render(<App />);
  fireEvent.click(screen.getByRole("link", {name: "View certificates and diplomas"}));
  const section = screen.getByRole("region", {name: "Certificates and diplomas"});
  expect(section).toHaveFocus();
  const credentials = within(section);
  expect(credentials.getByText(/Forecasting Using Machine Learning Tools/)).toBeVisible();
  expect(credentials.getByText("Master Diploma in Building Design")).toBeVisible();
  fireEvent.click(credentials.getByText(/Course completion certificates/));
  expect(credentials.getByText(/Statistics for AI/)).toBeVisible();
  expect(credentials.getAllByText(/hours$/)).toHaveLength(9);
  fireEvent.click(credentials.getByText(/Research publications and conferences/));
  expect(credentials.getByText(/air-entraining admixtures/)).toBeVisible();
  fireEvent.click(credentials.getByText(/Civil engineering workshops and internship/));
  expect(credentials.getByText(/practical workshop on surveying/)).toBeVisible();
  fireEvent.click(credentials.getByText(/Music, sport and school achievements/));
  expect(credentials.getByText(/four consecutive school years/)).toBeVisible();
  expect(credentials.getByText(/Kalaivani School of Music/)).toBeVisible();
  expect(section.querySelector("a, img, embed, object, iframe")).toBeNull();
  expect(section).not.toHaveTextContent(/https?:|UC-[0-9a-f]+|@|student id|registration number|roll (number|no)|\d{8,}/i);
});

test("the gallery filters academic photos, Pongal and the Meteor 350 by activity", () => {
  window.history.replaceState({}, "", "/gallery/");
  render(<App />);
  const photos = () => screen.getAllByRole("button", {name: /^View photo:/});
  expect(screen.getByAltText(/filtration pit in red loamy soil/)).toHaveAttribute("src", "/photos/thumb-ooty-recharge-poster.webp");
  expect(screen.getByAltText(/orange jacket beside our poster/)).toHaveAttribute("src", "/photos/thumb-ooty-poster-session.webp");
  expect(photos()).toHaveLength(22);
  for (const [category, count] of [["Teaching", 4], ["Conferences", 7], ["Talks & workshops", 5], ["Awards & press", 2]]) {
    const button = screen.getByRole("button", {name: category});
    fireEvent.click(button);
    expect(button).toHaveAttribute("aria-pressed", "true");
    expect(photos()).toHaveLength(count);
  }
  expect(screen.getByRole("button", {name: /DST GeoInnovate/})).toBeVisible();
  expect(screen.getByRole("button", {name: /Akshaya College/})).toBeVisible();
  fireEvent.click(screen.getByRole("button", {name: "Life & travel"}));
  expect(screen.getByAltText(/white dome at Chennai Harbour/)).toHaveAttribute("src", "/photos/thumb-chennai-visit.webp");
  expect(photos()).toHaveLength(4);
  expect(screen.getByRole("status")).toHaveTextContent("4 photos");
  expect(screen.getAllByRole("button", {name: /Pongal/})).toHaveLength(2);
  expect(screen.getByAltText(/blue Royal Enfield Meteor 350/)).toHaveAttribute("src", "/photos/thumb-meteor-350.webp");
  fireEvent.click(screen.getByRole("button", {name: "All photos"}));
  expect(photos()).toHaveLength(22);
  expect(screen.getByRole("button", {name: /National Water Policy at IISc/})).toBeVisible();
  expect(screen.getByRole("button", {name: /AERNA 2024/})).toBeVisible();
});

test("reviewed manuscripts are not listed as published", () => {
  window.history.replaceState({}, "", "/publications/");
  render(<App />);
  const filter = name => fireEvent.click(screen.getByRole("button", {name}));
  filter("Published");
  expect(screen.queryByText(/Canal reliability and early-season/)).toBeNull();
  expect(screen.getByText(/Economic valuation of irrigation water using/)).toBeVisible();
  filter("Under review");
  expect(screen.getByText(/Canal reliability and early-season/)).toBeVisible();
  expect(screen.getByText(/Required reviews complete/)).toBeVisible();
  filter("Submitted");
  expect(screen.getByText(/Operating Margins on Plots/)).toBeVisible();
});
