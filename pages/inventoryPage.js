import { BaseClass } from "./basePage.js";

export class InventoryPage extends BaseClass {
    constructor(page) {
        //console.log(1)
        super(page)
        this.page = page;
        this.openMenu = page.getByText("Open Menu");
        this.dynamiccatalog = page.getByText("Dynamic Catalog");
        this.slider = page.getByText("Slider");
        this.print = page.getByText("Dynamic Catalog - Slider");
        this.logout = page.getByText("Logout");

    }
    //methodName(){
    //console.log('2')
    // }
    // async InventoryPage() {
    //     await this.menu.click();
    //     await this.dynamiccatalog.click();
    //     await this.slider.click();
    //     let slider= await this.print.textContent();
    //     console.log(slider);
    //     await this.page.goBack();
    //     await this.menu.click();
    //     await this.logout.click();
    // }

    async menu(){
        // await this.openMenu.click();
        await this.clickElement(this.openMenu);

    }

    async catalog(){
        // await this.dynamiccatalog.click();
        await this.clickElement(this.dynamiccatalog);
    
    }

    async slide(){
        // await this.slider.click();
        await this.clickElement(this.slider);
        let slider=await this.getText(this.print);
        // let slider=await this.print.textContent();
        console.log(slider);
    }

    async back(){
        await this.page.goBack();
        

    }

    // async about(){
    //     await this.about().click();
    // }
    async logOut(){
        // await this.logout.click();
        await this.clickElement(this.logout);        

    }

}























// import { BaseClass } from "./basePage.js";
// export class InventoryPage extends BaseClass{

//     constructor(page) {
//         super(page)
//         this.page = page;
//         this.userMenu = page.locator("//button[text()='Open Menu']");
//         this.dynCatalog = page.locator("//a[text()='Dynamic Catalog']")
//         this.spinner = page.locator("//a[text()='Spinner']")
//         this.spinnerProduct= page.locator("//div[text()='Sauce Labs Bike Light']")
//         this.logOut = page.locator("//a[text()='Logout']")

//     }

//     async clicks1() {

//         await this.userMenu.click();
//         await this.dynCatalog.click();
//         await this.spinner.click();
//         let prodName=await this.spinnerProduct.innerText();
//         console.log("Product Name is:", prodName)
//     }

//     async clicks2() {
//         await this.userMenu.click();
//     }
//     async clicks3() {
//         await this.logOut.click();

//     }

// }
