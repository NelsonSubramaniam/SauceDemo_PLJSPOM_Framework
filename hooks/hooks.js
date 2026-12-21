import { test } from '@playwright/test';
import {logger} from '../Utils/loggerUtils'
import {config} from '../config/envConfig.js'

//beforeAll
//beforeEach
//afterAll
//afterEach

test.beforeAll(async ({ }) => {
    logger('Execution Started');

})

test.beforeEach(async ({ page }) => {
    console.log('Launching the URL');
    await page.goto(config.baseUrl);

})

test.afterEach(async ({ page }, testInfo) => {
    if (testInfo.status != testInfo.expectedStatus) {
        await page.screenshot({
            path: `screenshot/${testInfo.title}.png`
        })
    }
})

test.afterAll(async () => {
    console.log('test ended')
})