package com.example.web;

import static org.junit.jupiter.api.Assertions.assertTrue;

import com.example.support.Config;
import java.net.URI;
import java.time.Duration;
import org.junit.jupiter.api.AfterEach;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Tag;
import org.junit.jupiter.api.Test;
import org.openqa.selenium.By;
import org.openqa.selenium.WebDriver;
import org.openqa.selenium.chrome.ChromeDriver;
import org.openqa.selenium.chrome.ChromeOptions;
import org.openqa.selenium.remote.RemoteWebDriver;
import org.openqa.selenium.support.ui.ExpectedConditions;
import org.openqa.selenium.support.ui.WebDriverWait;

@Tag("web")
@Tag("smoke")
class LoginWebTest {
    WebDriver driver;

    @BeforeEach
    void open() throws Exception {
        ChromeOptions options = new ChromeOptions();
        if (Config.get("HEADLESS", "false").equals("true")) options.addArguments("--headless=new");
        String remote = Config.get("SELENIUM_URL", "");
        driver = remote.isEmpty()
            ? new ChromeDriver(options)
            : new RemoteWebDriver(URI.create(remote).toURL(), options);
    }

    @AfterEach
    void close() {
        if (driver != null) driver.quit();
    }

    @Test
    void validUserSeesProducts() {
        driver.get(Config.get("WEB_URL", "https://www.saucedemo.com"));
        driver.findElement(By.id("user-name")).sendKeys("standard_user");
        driver.findElement(By.id("password")).sendKeys("secret_sauce");
        driver.findElement(By.id("login-button")).click();
        assertTrue(new WebDriverWait(driver, Duration.ofSeconds(10))
            .until(ExpectedConditions.visibilityOfElementLocated(By.className("inventory_list"))).isDisplayed());
    }
}
