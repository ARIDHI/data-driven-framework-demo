import { $, browser, expect } from '@wdio/globals';
import { loginData } from '../test-data/login-data.js';

describe('Login - Data Driven Testing', () => {

    loginData.forEach((data) => {

        it(`should login with ${data.username}`, async () => {

            await browser.url('/');

            await $('#user-name').setValue(data.username);
            await $('#password').setValue(data.password);
            await $('#login-button').click();

            if (data.expectedResult === 'success') {

                await expect($('.title')).toHaveText('Products');

            } else {

                await expect($('[data-test="error"]')).toBeDisplayed();

            }

        });

    });

});