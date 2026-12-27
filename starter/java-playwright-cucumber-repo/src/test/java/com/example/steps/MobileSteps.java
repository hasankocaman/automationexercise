package com.example.steps;

import static org.junit.jupiter.api.Assertions.assertEquals;

import com.example.mobile.BrowserStackMaestroRunner;
import com.example.mobile.FlowRunner;
import com.example.mobile.LocalMaestroRunner;
import com.example.support.Config;
import io.cucumber.java.Scenario;
import io.cucumber.java.Before;
import io.cucumber.java.en.Then;
import java.nio.file.Path;

public class MobileSteps {
    private Scenario scenario;

    @Before("@mobile")
    public void remember(Scenario scenario) {
        this.scenario = scenario;
    }

    @Then("the Maestro flow {string} passes")
    public void flowPasses(String flow) throws Exception {
        FlowRunner runner = Config.get("MAESTRO_TARGET", "local").equals("browserstack")
            ? new BrowserStackMaestroRunner()
            : new LocalMaestroRunner();
        FlowRunner.FlowResult result = runner.run(Path.of("mobile", "flows", flow));
        scenario.attach(result.output(), "text/plain", "maestro.log");
        assertEquals(0, result.exitCode(), result.output());
    }
}
