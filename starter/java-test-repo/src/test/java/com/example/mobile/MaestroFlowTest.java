package com.example.mobile;

import static org.junit.jupiter.api.Assertions.assertEquals;

import io.qameta.allure.Allure;
import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.List;
import java.util.stream.Stream;
import org.junit.jupiter.api.Tag;
import org.junit.jupiter.params.ParameterizedTest;
import org.junit.jupiter.params.provider.MethodSource;

@Tag("mobile")
class MaestroFlowTest {
    private final FlowRunner runner = new LocalMaestroRunner();

    static List<Path> flows() throws IOException {
        try (Stream<Path> files = Files.list(Path.of("mobile", "flows"))) {
            return files.filter(f -> f.toString().endsWith(".yaml")).sorted().toList();
        }
    }

    @ParameterizedTest(name = "{0}")
    @MethodSource("flows")
    void flowPasses(Path flow) throws Exception {
        FlowRunner.FlowResult result = runner.run(flow);
        Allure.attachment("maestro.log", result.output());
        assertEquals(0, result.exitCode(), result.output());
    }
}
