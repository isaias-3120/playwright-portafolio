import { Before, After } from "@cucumber/cucumber";
import { chromium, firefox, webkit, BrowserType } from "@playwright/test";
import { CustomWorld } from "./world";

Before(async function (this: CustomWorld) {
  const headed = process.env.HEADED === "1" || process.env.HEADED === "true";

  this.browser = await chromium.launch({
    headless: !headed
  });

  this.context = await this.browser.newContext();
  this.page = await this.context.newPage();
});

After(async function (this: CustomWorld) {
  await this.page?.close();
  await this.context?.close();
  await this.browser?.close();
});