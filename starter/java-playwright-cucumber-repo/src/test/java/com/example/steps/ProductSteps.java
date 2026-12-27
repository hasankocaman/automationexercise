package com.example.steps;

import static org.junit.jupiter.api.Assertions.assertEquals;

import com.example.support.Config;
import com.example.support.World;
import com.google.gson.JsonParser;
import io.cucumber.java.en.Then;
import io.cucumber.java.en.When;

public class ProductSteps {
    private final World world;

    public ProductSteps(World world) {
        this.world = world;
    }

    @When("product {int} is requested")
    public void requestProduct(int id) {
        world.response = world.api.get(
            Config.get("API_URL", "https://jsonplaceholder.typicode.com") + "/posts/" + id);
    }

    @Then("the status is {int}")
    public void statusIs(int expected) {
        assertEquals(expected, world.response.status());
    }

    @Then("the product id is {int}")
    public void productIdIs(int expected) {
        int actual = JsonParser.parseString(world.response.text()).getAsJsonObject().get("id").getAsInt();
        assertEquals(expected, actual);
    }
}
