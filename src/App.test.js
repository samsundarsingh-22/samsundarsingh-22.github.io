import { fireEvent, render, screen } from "@testing-library/react";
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

test("the gallery filters academic photos and the Meteor 350 by activity", () => {
  window.history.replaceState({}, "", "/gallery/");
  render(<App />);
  const photos = () => screen.getAllByRole("button", {name: /^View photo:/});
  expect(photos()).toHaveLength(17);
  for (const [category, count] of [["Teaching", 4], ["Conferences", 5], ["Talks & workshops", 5], ["Awards & press", 2]]) {
    const button = screen.getByRole("button", {name: category});
    fireEvent.click(button);
    expect(button).toHaveAttribute("aria-pressed", "true");
    expect(photos()).toHaveLength(count);
  }
  expect(screen.getByRole("button", {name: /DST GeoInnovate/})).toBeVisible();
  expect(screen.getByRole("button", {name: /Akshaya College/})).toBeVisible();
  fireEvent.click(screen.getByRole("button", {name: "On the road"}));
  expect(photos()).toHaveLength(1);
  expect(screen.getByRole("status")).toHaveTextContent("1 photo");
  expect(screen.getByAltText(/blue Royal Enfield Meteor 350/)).toHaveAttribute("src", "/photos/thumb-meteor-350.webp");
  fireEvent.click(screen.getByRole("button", {name: "All photos"}));
  expect(photos()).toHaveLength(17);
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
