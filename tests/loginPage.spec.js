import { test } from '@playwright/test'
import { LoginPage } from '../pages/loginPage'
import {BaseClass, basePage} from '../pages/basePage'
import userData from '../test-data/data.json';

test.only('Valid User login', async ({ page }) => {

  const loginPage = new LoginPage(page);
  const basePage= new BaseClass(page);
  await page.goto('https://www.saucedemo.com/');
  await loginPage.login(
    userData.validuser.username,
    userData.validuser.password
  );


})

test('Invalid User login', async ({ page }) => {

  const loginPage = new LoginPage(page);
  await page.goto('https://www.saucedemo.com/');
  await loginPage.login(
    userData.invaliduser.username,
    userData.invaliduser.password
  ); 



})