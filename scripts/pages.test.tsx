import { afterEach, expect, test, vi } from "vitest";
import {
  act,
  cleanup,
  render,
  screen,
  fireEvent,
} from "@testing-library/react";
import Approval from "../src/components/agent-approval";
import Diff from "../src/components/diff-review";
import Billing, { charge } from "../src/components/cost-billing";
import Monitor from "../src/components/run-monitor";
afterEach(() => {
  cleanup();
  vi.useRealTimers();
});
const click = (label: string) => fireEvent.click(screen.getByText(label));
test("decisions stay with their requests and cannot be repeated", () => {
  render(<Approval />);
  click("Approve");
  expect(screen.getByText("Approve").closest("button")?.disabled).toBe(true);
  click("Export customer records");
  click("Reject");
  expect(screen.getByText("1 pending")).toBeTruthy();
  click("Deploy checkout service");
  expect(screen.getAllByText("Approved")).toHaveLength(2);
});
test("diff context and independent file decisions", () => {
  render(<Diff />);
  click("Changes only");
  expect(screen.queryByText(/export const retry/)).toBeNull();
  fireEvent.click(screen.getAllByText("Accept file")[0]);
  fireEvent.click(screen.getAllByText("Request changes")[1]);
  expect(screen.getByText("2 of 2 files reviewed")).toBeTruthy();
  click("Show context");
  expect(screen.getByText(/export const retry/)).toBeTruthy();
});
test("separate input and output rates", () => {
  expect(charge(1e6, 0)).toBe(3);
  expect(charge(0, 1e6)).toBe(15);
  expect(charge(0, 0)).toBe(0);
});
test("date selection updates spend and tokens", () => {
  render(<Billing />);
  expect(screen.getByText("$5.85")).toBeTruthy();
  click("Today");
  expect(screen.getByText("97,600")).toBeTruthy();
  expect(screen.getByText("$0.59")).toBeTruthy();
});
test("parallel tasks pause, finish and replay", () => {
  vi.useFakeTimers();
  render(<Monitor />);
  expect(screen.getAllByText("Running")).toHaveLength(2);
  click("Pause");
  act(() => vi.advanceTimersByTime(5000));
  expect(screen.getByText("6s / 18s")).toBeTruthy();
  click("Resume");
  act(() => vi.advanceTimersByTime(12000));
  expect(screen.getAllByText("Complete")).toHaveLength(4);
  click("Replay");
  expect(screen.getByText("0s / 18s")).toBeTruthy();
});
