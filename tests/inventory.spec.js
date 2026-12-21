import { test } from '@playwright/test'
import { LoginPage } from '../pages/loginPage'
import { InventoryPage } from '../pages/inventoryPage'

import userData from '../test-data/data.json';
import { BaseClass } from '../pages/basePage';

test('Inventory Check', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const inventory = new InventoryPage(page);
    const basePage= new BaseClass(page);
    await page.goto('https://www.saucedemo.com/')
    await loginPage.login(
        userData.validuser.username,
        userData.validuser.password
    );

    //alert
    page.on('dialog', async dialog => {
        await dialog.accept(); // dismiss with OK
    });

    await inventory.clicks1();
    
    await page.goBack();

    await inventory.clicks2();

    await inventory.clicks3();

    await page.waitForTimeout(3000)

})