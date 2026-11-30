class LoginPage{
    constructor(page){
        this.page = page;
        this.userNameInput = page.locator("#user-name");
        this.passwordInput = page.locator("#password");
        this.loginButton = page.locator("#login-button");
        this.errorMessage = page.locator("[data-test = 'error']");
    }

    async goto(){
        await this.page.goto('https://www.saucedemo.com/')
    }

    async login(username, password){
        await this.userNameInput.fill(username);
        await this.passwordInput.fill(password);
        await this.loginButton.click();
    }
}

export { LoginPage };