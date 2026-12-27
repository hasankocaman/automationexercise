package com.example.support;

import com.microsoft.playwright.APIRequestContext;
import com.microsoft.playwright.APIResponse;
import com.microsoft.playwright.Browser;
import com.microsoft.playwright.BrowserContext;
import com.microsoft.playwright.Page;
import com.microsoft.playwright.Playwright;

// Cucumber creates a new World for every scenario and gives it to every step class.
// Cucumber her senaryo için yeni bir World kurar ve bütün step sınıflarına onu verir.
public class World {
    public Playwright playwright;
    public Browser browser;
    public BrowserContext context;
    public Page page;
    public APIRequestContext api;
    public APIResponse response;
}
