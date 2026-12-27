package com.example.steps;

import static com.microsoft.playwright.assertions.PlaywrightAssertions.assertThat;

import com.example.support.Config;
import com.example.support.World;
import com.microsoft.playwright.Page;
import com.microsoft.playwright.options.AriaRole;
import com.microsoft.playwright.options.WaitUntilState;
import io.cucumber.java.en.Given;
import io.cucumber.java.en.Then;
import io.cucumber.java.en.When;

public class LoginSteps {
    private final World world;

    public LoginSteps(World world) {
        this.world = world;
    }

    @Given("the login page is open")
    public void openLoginPage() {
        // Do not wait for fonts and trackers, the next steps wait for what they need
        // Yazı tipi ve izleyicileri bekleme, sonraki step'ler gerekeni kendisi bekler
        world.page.navigate(Config.get("WEB_URL", "https://www.saucedemo.com"),
            new Page.NavigateOptions().setWaitUntil(WaitUntilState.DOMCONTENTLOADED));
    }

    @When("the user logs in as {string}")
    public void logIn(String user) {
        world.page.getByPlaceholder("Username").fill(user);
        world.page.getByPlaceholder("Password").fill("secret_sauce");
        world.page.getByRole(AriaRole.BUTTON, new Page.GetByRoleOptions().setName("Login")).click();
    }

    @Then("the product list is visible")
    public void productListIsVisible() {
        assertThat(world.page.locator(".inventory_list")).isVisible();
    }

    @Then("the message {string} is visible")
    public void messageIsVisible(String text) {
        assertThat(world.page.getByText(text)).isVisible();
    }
}
