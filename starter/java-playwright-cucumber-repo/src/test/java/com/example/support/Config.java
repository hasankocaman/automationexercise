package com.example.support;

public final class Config {
    private Config() {}

    // Env variable first, then the default / Önce environment variable, yoksa varsayılan
    public static String get(String name, String fallback) {
        String value = System.getenv(name);
        return value == null || value.isBlank() ? fallback : value;
    }

    public static String required(String name) {
        String value = get(name, "");
        // Azure leaves "$(NAME)" as it is when the variable is not defined
        // Azure, tanımlı olmayan değişkeni "$(AD)" diye olduğu gibi bırakır
        if (value.isEmpty() || value.startsWith("$(")) {
            throw new IllegalStateException(name + " is not set");
        }
        return value;
    }
}
