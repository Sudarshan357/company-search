import { NextRequest } from "next/server";
import { expect, it } from "vitest";
import { proxy } from "../src/proxy";

const location = (path: string) =>
  proxy(new NextRequest(`http://localhost${path}`)).headers.get("location");

it("redirects a lower-case company number to the real address", () => {
  expect(location("/company/u24354dl2019ptc133291")).toBe("http://localhost/company/U24354DL2019PTC133291");
});

it.each(["/company/U24354DL2019PTC133291", "/company/nonsense", "/company/%3Cscript%3E"])(
  "leaves %s alone",
  (path) => expect(location(path)).toBeNull(),
);
