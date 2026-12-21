// import {test,} from '@playwright/test';
import {test} from '../fixtures/pageFixture';
// import {loginPage} from '../pages/loginPage';
// import {inventory} from '../pages/inventory';
import data from '../test-data/data.json';
import '../hooks/hooks.js'
//import '../config/envConfig'
import { config } from '../config/envConfig';

test('validate login page', async ({page, loginPage, inventoryPage}) => {
    // const loginPage = new LoginPage(page);
    //await page.goto('https://www.saucedemo.com/');
    // await navigate()

    // await loginPage.login(data.validUser.username,
    //     data.validUser.password);
    
    await loginPage.login(config.userName,config.passWord )

    page.on('dialog', async (Dialog) => {
        console.log(Dialog.message());
        console.log(Dialog.type());
        if(Dialog.type() === 'alert'){
            Dialog.accept()
        }
    })

    // const inventoryPage = new InventoryPage(page);
    await inventoryPage.menu();
    await inventoryPage.catalog();
    await inventoryPage.slide();
    await inventoryPage.back();
    await inventoryPage.menu();
    await inventoryPage.logOut();

})