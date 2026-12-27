package com.example.support;

public final class Config {
    private Config() {}

    // Env variable first, then the default / Önce environment variable, yoksa varsayılan
    public static String get(String name, String fallback) {
        String value = System.getenv(name);
        return value == null || value.isBlank() ? fallback : value;
    }
}
