import { act, fireEvent, render, screen, within } from "@testing-library/react";
import App from "./App";
import { entries } from "./events";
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

test.each(["/", "/contact/"])("%s links to the IISc department profile", path => {
  window.history.replaceState({}, "", path);
  render(<App />);
  const profile = screen.getByTitle("IISc Department Profile");
  expect(profile).toBeVisible();
  expect(profile).toHaveAttribute("href", "https://mgmt.iisc.ac.in/people/students/s98");
});

test.each(["/", "/contact/", "/gallery/"])("%s includes both social accounts", path => {
  window.history.replaceState({}, "", path);
  render(<App />);
  expect(screen.getByRole("link", {name: "YouTube"})).toHaveAttribute("href", "https://www.youtube.com/@SSSVlogsSam");
  expect(screen.getByRole("link", {name: "Instagram"})).toHaveAttribute("href", "https://www.instagram.com/samsundarsingh_22/");
});

afterEach(() => {
  jest.useRealTimers();
});

test("the homepage announces the PhD defence and lets visitors pause the marquee", () => {
  jest.useFakeTimers();
  jest.setSystemTime(new Date("2026-12-27T10:00:00+05:30"));
  window.history.replaceState({}, "", "/");
  render(<App />);
  const box = screen.getByRole("region", {name: "News and updates"});
  const news = within(box);
  expect(news.getByText("PhD defence")).toBeVisible();
  expect(box.querySelector(".news-track")).toHaveTextContent("28 December 2026 at 11:00 a.m. IST");
  expect(box.querySelector("time")).toHaveAttribute("datetime", "2026-12-28T11:00:00+05:30");
  expect(box.querySelector("time")).toHaveTextContent("Monday, 28 December 2026 11:00 a.m. IST");
  fireEvent.click(news.getByRole("button", {name: "Pause announcement"}));
  expect(box.querySelector(".news-track")).toHaveStyle({animationPlayState: "paused"});
  fireEvent.click(news.getByRole("button", {name: "Resume announcement"}));
  expect(box.querySelector(".news-track").style.animationPlayState).toBe("");
  const link = news.getByRole("link", {name: "Invitation & abstract"});
  expect(link).toHaveAttribute("href", "/events/#phd-defence");
  expect(news.queryByText("Abstract")).toBeNull();
  fireEvent.click(link);
  expect(screen.getByText("Abstract")).toBeVisible();
  expect(screen.queryByRole("button", {name: "Pause announcement"})).toBeNull();
});

test("the homepage expires on an open tab at 11 am IST but the archive remains", () => {
  jest.useFakeTimers();
  jest.setSystemTime(new Date("2026-12-29T10:59:59+05:30"));
  window.history.replaceState({}, "", "/");
  render(<App />);
  expect(screen.getByText("News and updates")).toBeVisible();
  act(() => jest.advanceTimersByTime(1000));
  expect(screen.queryByText("News and updates")).toBeNull();
  fireEvent.click(screen.getByRole("link", {name: "News & Events"}));
  expect(screen.getByRole("heading", {level: 1, name: "News & Events"})).toBeVisible();
  expect(screen.getByText("Open oral presentation")).toBeVisible();
  expect(screen.getByText("Abstract")).toBeVisible();
});

test("the defence collage gets its own 24 hours in the marquee and stays in the archive", () => {
  const news = entries.find(item => item.id === "phd-defence-photos");
  jest.useFakeTimers();
  jest.setSystemTime(Date.parse(news.publishedAt) - 1000);
  window.history.replaceState({}, "", "/");
  render(<App />);
  expect(screen.queryByText("News and updates")).toBeNull();
  act(() => jest.advanceTimersByTime(1000));
  const box = screen.getByRole("region", {name: "News and updates"});
  expect(box).toHaveTextContent("Posted 30 December 2026");
  expect(box.querySelector(".news-track")).toHaveTextContent("IISc Bengaluru on 28 December 2026");
  expect(box).not.toHaveTextContent(/All are welcome|p\.m\. IST/);
  expect(within(box).getByRole("link", {name: "View collage"})).toHaveAttribute("href", "/events/#phd-defence-photos");
  const preview = within(box).getByRole("link", {name: "PhD defence in photos"});
  expect(preview.querySelector("img")).toHaveAttribute("src", "/photos/iisc-phd-defence.jpg");
  act(() => jest.advanceTimersByTime(86400000 - 1));
  expect(box).toBeVisible();
  act(() => jest.advanceTimersByTime(1));
  expect(screen.queryByText("News and updates")).toBeNull();
  fireEvent.click(screen.getByRole("link", {name: "News & Events"}));
  const post = screen.getByRole("article", {name: "PhD defence in photos"});
  const photo = within(post).getByRole("img", {name: /Sam Sundar Singh E presenting/});
  expect(photo.closest("a")).toHaveAttribute("href", photo.getAttribute("src"));
  expect(screen.getByText("Open oral presentation")).toBeVisible();
});

test("the original defence link redirects to the full permanent invitation after expiry", () => {
  jest.useFakeTimers();
  jest.setSystemTime(new Date("2027-01-01T00:00:00Z"));
  window.history.replaceState({}, "", "/#phd-defence");
  render(<App />);
  expect(window.location.pathname).toBe("/events/");
  expect(window.location.hash).toBe("#phd-defence");
  const notice = screen.getByRole("article", {name: "PhD defence"});
  expect(notice).toHaveFocus();
  expect(notice).toHaveTextContent("Mr. Sam Sundar Singh E.");
  expect(notice).toHaveTextContent("Prof. Parthasarathy Ramachandran");
  expect(notice).toHaveTextContent("Meeting Room (Room No. 105)");
  expect(notice).toHaveTextContent("Production Function Approaches in the Pennaiyar River Basin, India");
  expect(notice).toHaveTextContent("2017–18 to 2021–22");
  expect(notice).toHaveTextContent("local groundwater and irrigation infrastructure conditions.");
  expect(notice).toHaveTextContent("All are welcome");
  fireEvent.click(screen.getByRole("link", {name: "Back to homepage"}));
  expect(screen.queryByText("News and updates")).toBeNull();
  expect(window.location.hash).toBe("");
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

test("featured research opens the Pennaiyar chart and lets readers compare districts", () => {
  window.history.replaceState({}, "", "/#research");
  render(<App />);
  const featured = screen.getByRole("region", {name: "Featured research"});
  expect(featured).toHaveFocus();
  fireEvent.click(within(featured).getByRole("link", {name: /Valuing irrigation water/}));
  expect(screen.getByRole("article", {name: /Valuing water in the Pennaiyar/})).toHaveFocus();
  const chart = within(screen.getByRole("figure", {name: /Annual rainfall/}));
  const district = chart.getByRole("combobox", {name: "Rainfall by district"});
  expect(district).toHaveValue("Basin average");
  expect(chart.getAllByRole("option")).toHaveLength(8);
  expect(chart.getByText("821 mm")).toBeVisible();
  fireEvent.change(district, {target: {value: "Dharmapuri"}});
  const row = chart.getByText("2020–21").closest("li");
  expect(within(row).getByText("789")).toBeVisible();
  expect(chart.getByText("789 mm")).toBeVisible();
  expect(chart.getByRole("link", {name: /Table 4/})).toHaveAttribute("href", "https://doi.org/10.1016/j.agwat.2026.110521");
});

test("the homepage research tools link opens both full maps and their interactive atlases", () => {
  window.history.replaceState({}, "", "/");
  render(<App />);
  fireEvent.click(screen.getByRole("link", {name: "View details"}));
  const section = screen.getByRole("region", {name: "Atlases and research software"});
  expect(section).toHaveFocus();
  const maps = within(section);
  const base = "https://samsundarsingh-22.github.io/";
  for (const [name, path, file, anchor] of [
    ["India", "india-water-research-atlas/", "current_commands.png", "#atlas"],
    ["Friant", "friant-water-research-atlas/", "study-area.png", "#map"],
  ]) {
    expect(maps.getByRole("link", {name: new RegExp("Open full-size map: .*" + name)}))
      .toHaveAttribute("href", base + path + "assets/" + file);
    expect(maps.getByRole("link", {name: "Explore the " + name + " atlas"}))
      .toHaveAttribute("href", base + path + anchor);
  }
});

test("the WCERE logo accompanies Nova only for the World Congress", () => {
  window.history.replaceState({}, "", "/publications/#conferences");
  render(<App />);
  const entry = screen.getByRole("heading", {name: /7th World Congress/}).closest("li");
  expect(entry.querySelector('img[src="/marks/wcere.png"]')).toBeVisible();
  expect(entry.querySelector('img[src="/marks/nova.png"]')).toBeVisible();
  expect(document.querySelectorAll('img[src="/marks/wcere.png"]')).toHaveLength(1);
});

test("WCERE branding follows the three congress photos in the gallery and viewer", () => {
  window.history.replaceState({}, "", "/gallery/");
  render(<App />);
  const mark = 'img[src="/marks/wcere.png"]';
  expect(document.querySelectorAll(mark)).toHaveLength(3);
  fireEvent.click(screen.getByRole("button", {name: "Conferences"}));
  const photos = screen.getAllByRole("button", {name: /^View photo:/});
  const viewer = document.querySelector("dialog");
  viewer.showModal = () => viewer.setAttribute("open", "");
  for (const [i, photo] of photos.entries()) {
    if (i === 0) fireEvent.click(photo);
    else fireEvent.click(within(viewer).getByRole("button", {name: "Next photo"}));
    const wcere = Boolean(photo.querySelector('img[src^="/photos/thumb-wcere"]'));
    expect(Boolean(photo.querySelector(mark))).toBe(wcere);
    expect(Boolean(viewer.querySelector(mark))).toBe(wcere);
  }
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
