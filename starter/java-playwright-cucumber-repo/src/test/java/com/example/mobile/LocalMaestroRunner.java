package com.example.mobile;

import com.example.support.Config;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.concurrent.TimeUnit;

public class LocalMaestroRunner implements FlowRunner {
    @Override
    public FlowResult run(Path flow) throws Exception {
        boolean windows = System.getProperty("os.name").startsWith("Windows");
        String maestro = Config.get("MAESTRO_BIN", windows ? "maestro.bat" : "maestro");
        String name = flow.getFileName().toString().replace(".yaml", "");
        Path reports = Files.createDirectories(Path.of("target", "maestro"));
        Path log = reports.resolve(name + ".log");

        // Output goes to a file so a full pipe can never block / Çıktı dosyaya gider, boru dolup kilitlenmez
        Process process = new ProcessBuilder(maestro, "test", flow.toString(),
                "--format", "JUNIT", "--output", reports.resolve(name + ".xml").toString())
            .redirectErrorStream(true)
            .redirectOutput(log.toFile())
            .start();

        if (!process.waitFor(5, TimeUnit.MINUTES)) {
            process.descendants().forEach(ProcessHandle::destroyForcibly);
            process.destroyForcibly();
            return new FlowResult(-1, "Maestro did not finish in 5 minutes. Log: " + log);
        }
        return new FlowResult(process.exitValue(), Files.readString(log));
    }
}
