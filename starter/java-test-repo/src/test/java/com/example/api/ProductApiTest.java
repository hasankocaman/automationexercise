package com.example.api;

import static io.restassured.RestAssured.given;
import static org.hamcrest.Matchers.equalTo;

import com.example.support.Config;
import org.junit.jupiter.api.Tag;
import org.junit.jupiter.api.Test;

@Tag("api")
@Tag("smoke")
class ProductApiTest {
    @Test
    void productReturnsItsId() {
        given()
            .baseUri(Config.get("API_URL", "https://jsonplaceholder.typicode.com"))
        .when()
            .get("/posts/1")
        .then()
            .statusCode(200)
            .body("id", equalTo(1));
    }
}
