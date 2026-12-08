import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, beforeAll, describe, expect, it, vi } from "vitest";
import { FORM_ENDPOINT } from "@/config/business";
import {
  buildDeletionPayload,
  generateRequestId,
  normaliseIndianMobile,
  validateDeletionRequest,
  type DeletionRequestInput,
} from "@/lib/accountDeletion";
import DeleteAccount from "@/pages/DeleteAccount";

const valid: DeletionRequestInput = {
  fullName: "Ravi Kumar",
  mobile: "+91 98765 43210",
  email: "ravi@example.com",
  accountType: "job_seeker",
  reason: "",
  confirmed: true,
};

beforeAll(() => {
  window.scrollTo = vi.fn() as unknown as typeof window.scrollTo;
});

afterEach(() => {
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
});

describe("account deletion helpers", () => {
  it("normalises Indian mobile numbers", () => {
    expect(normaliseIndianMobile("+91 98765 43210")).toBe("9876543210");
    expect(normaliseIndianMobile("919876543210")).toBe("9876543210");
    expect(normaliseIndianMobile("09876543210")).toBe("9876543210");
    expect(normaliseIndianMobile("98765-43210")).toBe("9876543210");
    expect(normaliseIndianMobile("12345")).toBeNull();
    expect(normaliseIndianMobile("5876543210")).toBeNull();
  });

  it("accepts a valid request", () => {
    expect(validateDeletionRequest(valid)).toEqual({});
  });

  it("rejects missing or invalid fields", () => {
    const errors = validateDeletionRequest({
      fullName: " ",
      mobile: "123",
      email: "not-an-email",
      accountType: "",
      reason: "",
      confirmed: false,
    });
    expect(Object.keys(errors).sort()).toEqual(["accountType", "confirmed", "email", "fullName", "mobile"]);
  });

  it("generates reference IDs in the expected format", () => {
    const id = generateRequestId(new Date("2026-12-04T10:00:00Z"));
    expect(id).toMatch(/^IMDEL-20261204-[A-Z2-9]{6}$/);
    expect(generateRequestId()).not.toBe(generateRequestId());
  });

  it("builds a payload tagged as an account deletion request", () => {
    const data = buildDeletionPayload(valid, "IMDEL-1", new Date("2026-12-04T10:00:00Z"));
    expect(data.get("formType")).toBe("account_deletion");
    expect(data.get("Request ID")).toBe("IMDEL-1");
    expect(data.get("Mobile Number")).toBe("9876543210");
    expect(data.get("Account Type")).toBe("Job Seeker");
  });
});

describe("account deletion page", () => {
  const renderPage = () =>
    render(
      <MemoryRouter>
        <DeleteAccount />
      </MemoryRouter>,
    );

  const fillValid = () => {
    fireEvent.change(screen.getByLabelText(/Full name/i), { target: { value: valid.fullName } });
    fireEvent.change(screen.getByLabelText(/Registered mobile number/i), { target: { value: valid.mobile } });
    fireEvent.change(screen.getByLabelText(/Email address/i), { target: { value: valid.email } });
    fireEvent.change(screen.getByLabelText(/Account type/i), { target: { value: "job_seeker" } });
    fireEvent.click(screen.getByRole("checkbox"));
  };

  it("is publicly accessible and shows validation errors instead of submitting an empty form", () => {
    const fetchMock = vi.fn();
    vi.stubGlobal("fetch", fetchMock);
    renderPage();
    fireEvent.click(screen.getByRole("button", { name: /submit deletion request/i }));
    expect(screen.getAllByRole("alert").length).toBeGreaterThanOrEqual(5);
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("submits a valid request to the form endpoint and shows a reference number", async () => {
    const fetchMock = vi.fn().mockResolvedValue(new Response(null));
    vi.stubGlobal("fetch", fetchMock);
    renderPage();
    fillValid();
    fireEvent.click(screen.getByRole("button", { name: /submit deletion request/i }));

    await waitFor(() => expect(screen.getByText(/Deletion request submitted/i)).toBeInTheDocument());
    expect(fetchMock).toHaveBeenCalledTimes(1);
    const [url, init] = fetchMock.mock.calls[0];
    expect(url).toBe(FORM_ENDPOINT);
    expect((init.body as URLSearchParams).get("formType")).toBe("account_deletion");
    expect(screen.getByText(/^IMDEL-\d{8}-[A-Z2-9]{6}$/)).toBeInTheDocument();
  });

  it("shows an error (not a false success) when the request cannot be sent", async () => {
    vi.spyOn(console, "error").mockImplementation(() => {});
    vi.stubGlobal("fetch", vi.fn().mockRejectedValue(new TypeError("Failed to fetch")));
    renderPage();
    fillValid();
    fireEvent.click(screen.getByRole("button", { name: /submit deletion request/i }));

    await waitFor(() => expect(screen.getByText(/couldn't send your request/i)).toBeInTheDocument());
    expect(screen.queryByText(/Deletion request submitted/i)).toBeNull();
  });
});
