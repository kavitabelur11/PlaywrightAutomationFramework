const {test,expect} = require ('@playwright/test');


test.only ('first Test', async ({page})=>
{
    await page.goto("https://www.canva.com/");

});

























test('Browser Context Playwright test', async ({browser})=>
{ 
   // chrome =plugin/cookie
    const context = await browser.newContext();
    const page = await context.newPage();
    await page.goto("https://google.com");
});

test('Page Context Playwright test', async ({page})=>
{
    await page.goto ("https://google.com");
    console.log(await page.title());
    await expect (page).toHaveTitle("Google");

});

test('Rahulshetty academy page login ', async ({page})=>
{
    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
    await page.locator("#username").fill("rahulshettyacedemy");
    await page.locator("#password").fill("learning");
    await page.locator("#signInBtn").click();

});

test('capture error message', async ({page})=>
{
const username = page.locator("#username");
const password = page.locator("#password");
const signInBtn = page.locator("#signInBtn");
const errorMsg = page.locator("[style*='block']");

    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
    await username.fill("RahulhettyAcedy");
    await password.fill("learning");
    await signInBtn.click();
    console.log(await errorMsg.textContent());

    await username.fill("");
    await username.fill("rahulshettyacademy");
    await signInBtn.click();

    console.log(await page.locator(".card-body a").first().textContent());

});

test ('UI Controls ', async ({page})=>
{
    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");

    const username = page.locator("#username");
    const password = page.locator("#password");

    // select drop down option
    const dropdown = page.locator("select.form-control");
    await dropdown.selectOption("consult");

    await page.locator(".radiotextsty").last().click();
    await page.locator("#okayBtn").click();

    //assertions
    console.log(await page.locator(".radiotextsty").last().isChecked());
    expect (page.locator(".radiotextsty").last()).toBeChecked();
    // await page.pause();

    //checkbox click, uncheck and assertion

    await page.locator("#terms").click();
    await expect (page.locator("#terms")).toBeChecked();
    await page.locator("#terms").uncheck();
    expect (await page.locator("#terms").isChecked()).toBeFalsy();


});

test('@Child windows hadl', async ({browser})=>
 {
    const context = await browser.newContext();
    const page =  await context.newPage();
    const userName = page.locator('#username');
    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
    const documentLink = page.locator("[href*='documents-request']");
 
    const [newPage]=await Promise.all(
   [
      context.waitForEvent('page'),//listen for any new page pending,rejected,fulfilled
      documentLink.click(),
   
   ])//new page is opened
   
 
   const  text = await newPage.locator(".red").textContent();
    const arrayText = text.split("@")
    const domain =  arrayText[1].split(" ")[0]
    //console.log(domain);
    await page.locator("#username").fill(domain);
    console.log(await page.locator("#username").inputValue());
 
 })