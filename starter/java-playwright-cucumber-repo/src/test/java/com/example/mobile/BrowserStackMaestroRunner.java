package com.example.mobile;

import com.example.support.Config;
import com.google.gson.JsonArray;
import com.google.gson.JsonObject;
import com.google.gson.JsonParser;
import java.io.ByteArrayOutputStream;
import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.Base64;
import java.util.Set;
import java.util.zip.ZipEntry;
import java.util.zip.ZipOutputStream;

public class BrowserStackMaestroRunner implements FlowRunner {
    private static final Set<String> STILL_GOING = Set.of("running", "queued");

    private final String api = Config.get("BS_API",
        "https://api-cloud.browserstack.com/app-automate/maestro/v2");
    private final String auth = "Basic " + Base64.getEncoder().encodeToString(
        (Config.required("BROWSERSTACK_USERNAME") + ":" + Config.required("BROWSERSTACK_ACCESS_KEY"))
            .getBytes(StandardCharsets.UTF_8));
    private final HttpClient http = HttpClient.newHttpClient();

    @Override
    public FlowResult run(Path flow) throws Exception {
        Path app = Path.of(Config.required("APP_PATH"));
        String appUrl = upload("/app", app.getFileName().toString(), Files.readAllBytes(app))
            .get("app_url").getAsString();
        String suiteUrl = upload("/test-suite", "flows.zip", zip(flow.getParent()))
            .get("test_suite_url").getAsString();

        JsonObject body = new JsonObject();
        body.addProperty("app", appUrl);
        body.addProperty("testSuite", suiteUrl);
        body.addProperty("project", "java-playwright-cucumber");
        body.add("devices", list(Config.get("BS_DEVICE", "Google Pixel 8-14.0")));
        body.add("execute", list(flow.getFileName().toString()));
        String buildId = send(request("/android/build")
            .header("Content-Type", "application/json")
            .POST(HttpRequest.BodyPublishers.ofString(body.toString()))).get("build_id").getAsString();

        // Starting a build does not wait for it. We have to ask until it ends.
        // Build başlatmak sonucu beklemez. Bitene kadar biz sorarız.
        long pause = Long.parseLong(Config.get("BS_POLL_SECONDS", "15")) * 1000;
        long deadline = System.currentTimeMillis() + 30 * 60_000L;
        while (System.currentTimeMillis() < deadline) {
            JsonObject build = send(request("/builds/" + buildId).GET());
            String status = build.get("status").getAsString();
            if (!STILL_GOING.contains(status)) {
                return new FlowResult(status.equals("passed") ? 0 : 1, "build " + buildId + "\n" + build);
            }
            Thread.sleep(pause);
        }
        return new FlowResult(-1, "Build " + buildId + " did not finish in 30 minutes");
    }

    private HttpRequest.Builder request(String path) {
        return HttpRequest.newBuilder(URI.create(api + path)).header("Authorization", auth);
    }

    private JsonObject send(HttpRequest.Builder request) throws Exception {
        HttpResponse<String> response = http.send(request.build(), HttpResponse.BodyHandlers.ofString());
        if (response.statusCode() / 100 != 2) {
            throw new IllegalStateException("BrowserStack " + response.statusCode() + ": " + response.body());
        }
        return JsonParser.parseString(response.body()).getAsJsonObject();
    }

    private JsonObject upload(String path, String fileName, byte[] content) throws Exception {
        String boundary = "----file" + System.nanoTime();
        ByteArrayOutputStream body = new ByteArrayOutputStream();
        body.write(("--" + boundary + "\r\nContent-Disposition: form-data; name=\"file\"; filename=\""
            + fileName + "\"\r\nContent-Type: application/octet-stream\r\n\r\n").getBytes(StandardCharsets.UTF_8));
        body.write(content);
        body.write(("\r\n--" + boundary + "--\r\n").getBytes(StandardCharsets.UTF_8));
        return send(request(path)
            .header("Content-Type", "multipart/form-data; boundary=" + boundary)
            .POST(HttpRequest.BodyPublishers.ofByteArray(body.toByteArray())));
    }

    // BrowserStack wants a zip with ONE parent folder / BrowserStack zip içinde TEK üst klasör ister
    private static byte[] zip(Path folder) throws Exception {
        ByteArrayOutputStream bytes = new ByteArrayOutputStream();
        try (ZipOutputStream zip = new ZipOutputStream(bytes); var files = Files.walk(folder)) {
            for (Path file : files.filter(Files::isRegularFile).toList()) {
                zip.putNextEntry(new ZipEntry("flows/" + folder.relativize(file).toString().replace('\\', '/')));
                zip.write(Files.readAllBytes(file));
                zip.closeEntry();
            }
        }
        return bytes.toByteArray();
    }

    private static JsonArray list(String value) {
        JsonArray array = new JsonArray();
        array.add(value);
        return array;
    }
}
