package com.example.support;

import com.google.gson.JsonObject;
import com.microsoft.playwright.Browser;
import com.microsoft.playwright.BrowserType;
import com.microsoft.playwright.Playwright;
import java.net.URLEncoder;
import java.nio.charset.StandardCharsets;
import java.util.Map;

public final class Browsers {
    private Browsers() {}

    public static boolean onBrowserStack() {
        return Config.get("BROWSER_TARGET", "local").equals("browserstack");
    }

    // Without this, the first run silently downloads Firefox and WebKit too
    // Bu olmadan ilk koşu sessizce Firefox ve WebKit'i de indirir
    public static Playwright playwright() {
        return Playwright.create(new Playwright.CreateOptions()
            .setEnv(Map.of("PLAYWRIGHT_SKIP_BROWSER_DOWNLOAD", "1")));
    }

    // The only place that knows where the browser runs / Tarayıcının nerede çalıştığını bilen tek yer
    public static Browser open(Playwright playwright, String testName) {
        if (onBrowserStack()) {
            return playwright.chromium().connect(browserStackUrl(testName));
        }
        boolean headless = Config.get("HEADLESS", "false").equals("true");
        return playwright.chromium().launch(new BrowserType.LaunchOptions().setHeadless(headless));
    }

    static String browserStackUrl(String testName) {
        JsonObject caps = new JsonObject();
        caps.addProperty("browser", Config.get("BS_BROWSER", "chrome"));
        caps.addProperty("browser_version", "latest");
        caps.addProperty("os", Config.get("BS_OS", "Windows"));
        caps.addProperty("os_version", Config.get("BS_OS_VERSION", "11"));
        caps.addProperty("name", testName);
        caps.addProperty("build", "web-" + Config.get("BUILD_BUILDID", "local"));
        caps.addProperty("browserstack.username", Config.required("BROWSERSTACK_USERNAME"));
        caps.addProperty("browserstack.accessKey", Config.required("BROWSERSTACK_ACCESS_KEY"));
        return "wss://cdp.browserstack.com/playwright?caps="
            + URLEncoder.encode(caps.toString(), StandardCharsets.UTF_8);
    }
}
