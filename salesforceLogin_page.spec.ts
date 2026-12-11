import test, { chromium } from "@playwright/test"

test("Test to verify the browser function", async () => {
    // Launch the browser
    const browser = await chromium.launch();
    // Launch Browser context
    const context = await browser.newContext();
    // Open new page
    const page = await context.newPage();
    // Load the webpage URL
    await page.goto("https://login.salesforce.com//");
    
    //Click on the login with Username Button
    await page.getByRole("link", { name: "Log in with Username" }).click();
    // Verify Username field is visible
    await page.getByRole("textbox", { name: "Username" }).isVisible();
    // Enter the username
    await page.getByRole("textbox", { name: "Username" }).fill('amarnath.sundar@gmail.com');
    // Click Login button
    await page.getByRole("button", { name: "Log In" }).click();
    // Verify Username text field is visible
    await page.getByRole("textbox", { name: "Username" }).isVisible();
    //Verify Password text field is visible
    await page.getByRole("textbox", { name: "Password" }).isVisible();
    //Verify Remember me checkbox is visible
    await page.getByRole("checkbox", { name: "Remember me" }).isVisible();
    //Verify Forgot your password link is visible
    await page.getByRole("link", { name: "Forgot your password?" }).isVisible();
    //Verify 'Use Custome Domain' link is visible
    await page.getByRole("link", { name: "Use Custom Domain" }).isVisible();
    //Enter the password
    await page.getByRole("textbox", { name: "Password" }).fill('Ridhya@552012');
    //Click on the Login button
    await page.getByRole("button", { name: "Log In" }).click();
    
    // Click on the 'Remind me Later'in Register Your Mobile Phone page
    await page.getByRole("link", { name: "Remind me Later" }).click();
    // Verify Home page is visible
    await page.getByText("Home").isVisible();


    // Delay for 5 seconds
    await page.waitForTimeout(40000);
})