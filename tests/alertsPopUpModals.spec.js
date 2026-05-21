import { test, expect } from '@playwright/test';


test('Handling_Alerts_Confirm_Promps dialogs', async ({ page }) => {

    // To set up a listener for dialogs in Playwright,
    // you can use the page.on('dialog') event listener.
    // This listener will automatically detect and respond to any browser popups, 
    // including alerts,confirmations, and prompts.

    page.on('dialog', async dialog => {
        console.log(`Dialog message: ${dialog.message()}`);

        if (dialog.type() === 'alert') {

            await dialog.accept();

        } else if (dialog.type() === 'confirm') {

            await dialog.dismiss();

        } else if (dialog.type() === 'prompt') {

            await dialog.accept('I see myself working at capitec bank');

        }
    });

    await page.goto('https://the-internet.herokuapp.com/javascript_alerts');

    await page.locator("#content > div > ul > li:nth-child(1) > button").click()
    await page.locator("#content > div > ul > li:nth-child(2) > button").click()
    await page.locator("#content > div > ul > li:nth-child(3) > button").click()
})

test('Handling_Popup or New_Tab', async ({ page, context }) => {

    // navigate to the website

    await page.goto('https://demoqa.com/browser-windows')


    // wait for a new page to open when click the New Window button
    const [newPage] = await Promise.all([
        context.waitForEvent('page'),
        page.click('#windowButton')

    ])

    await newPage.waitForLoadState();
    console.log(await newPage.textContent('body'));

    await newPage.close(); // clean up

})

test('Switching beween Multiple windows', async ({ page, context }) => {

    // navigate to the website

    await page.goto('https://demoqa.com/browser-windows')


    // wait for a new page to open when click the New Window button
    const [tab] = await Promise.all([
        context.waitForEvent('page'),
        page.click('#tabButton')

    ])

    await tab.waitForLoadState();
    expect(await tab.textContent('body')).toContain('This is a sample page')

    // Bring he main page back to focus
    await page.bringToFront()

})

test('Handling Custom Modal dialogs', async ({ page }) => {

    // navigate to the website

    await page.goto('https://demoqa.com/modal-dialogs')

    // Click ShowSmallModal

    await page.click('#showSmallModal')

    // Make Sure the smalll modal is visible

    await expect(page.locator('.modal-body')).toBeVisible()

    // Capture the Small Modal Context and log it 
    const modalText = await page.locator('.modal-body')
    console.log(await modalText.textContent())

    // Close SmallModal and Double check that is no longer Visible
    await page.click('#closeSmallModal')
    await expect(page.locator('.modal-body')).toBeHidden()

})