import { BaseClass } from "./basePage.js";

export class LoginPage extends BaseClass {

  constructor(page) {
    super(page)
    this.page = page;
    this.userInput = page.getByPlaceholder('Username')
    this.password = page.getByPlaceholder('Password')
    this.loginBtn = page.locator('//input[@type="submit"]')
  }

  async login(username, password) {
    //await waitForElement(this.userInput); 
    await this.fillText(this.userInput,username);
    await this.fillText(this.password,password);
    await this.clickElement(this.loginBtn)
     
    

  }

}

