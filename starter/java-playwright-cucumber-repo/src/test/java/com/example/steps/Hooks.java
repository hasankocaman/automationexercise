package com.example.steps;

import com.example.support.Browsers;
import com.example.support.World;
import com.google.gson.JsonObject;
import com.microsoft.playwright.Tracing;
import io.cucumber.java.After;
import io.cucumber.java.Before;
import io.cucumber.java.Scenario;
import java.nio.file.Files;
import java.nio.file.Path;

public class Hooks {
    private final World world;

    public Hooks(World world) {
        this.world = world;
    }

    @Before("@web")
    public void openBrowser(Scenario scenario) {
        world.playwright = Browsers.playwright();
        world.browser = Browsers.open(world.playwright, scenario.getName());
        world.context = world.browser.newContext();
        world.context.tracing().start(new Tracing.StartOptions().setScreenshots(true).setSnapshots(true));
        world.page = world.context.newPage();
    }

    @After("@web")
    public void closeBrowser(Scenario scenario) throws Exception {
        try {
            if (world.page == null) return;
            if (scenario.isFailed()) {
                scenario.attach(world.page.screenshot(), "image/png", "screenshot");
                Path trace = Path.of("target", "traces", scenario.getId().replaceAll("\\W+", "-") + ".zip");
                world.context.tracing().stop(new Tracing.StopOptions().setPath(trace));
                scenario.attach(Files.readAllBytes(trace), "application/zip", "trace.zip");
            }
            if (Browsers.onBrowserStack()) reportToBrowserStack(scenario);
        } finally {
            if (world.browser != null) world.browser.close();
            if (world.playwright != null) world.playwright.close();
        }
    }

    // Without this, BrowserStack cannot know that an assertion failed
    // Bu olmadan BrowserStack bir assertion'ın kaldığını bilemez
    private void reportToBrowserStack(Scenario scenario) {
        JsonObject arguments = new JsonObject();
        arguments.addProperty("status", scenario.isFailed() ? "failed" : "passed");
        arguments.addProperty("reason", scenario.getName());
        JsonObject command = new JsonObject();
        command.addProperty("action", "setSessionStatus");
        command.add("arguments", arguments);
        world.page.evaluate("_ => {}", "browserstack_executor: " + command);
    }

    @Before("@api")
    public void openApi() {
        world.playwright = Browsers.playwright();
        world.api = world.playwright.request().newContext();
    }

    @After("@api")
    public void closeApi() {
        if (world.playwright != null) world.playwright.close();
    }
}
