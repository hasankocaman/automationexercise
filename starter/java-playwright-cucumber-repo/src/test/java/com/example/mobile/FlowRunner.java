package com.example.mobile;

import java.nio.file.Path;

public interface FlowRunner {
    FlowResult run(Path flow) throws Exception;

    record FlowResult(int exitCode, String output) {}
}
