package com.example;

import org.junit.platform.suite.api.IncludeEngines;
import org.junit.platform.suite.api.SelectClasspathResource;
import org.junit.platform.suite.api.Suite;

// Surefire only looks for *Test classes. This one hands over to Cucumber.
// Surefire yalnız *Test sınıflarını arar. Bu sınıf işi Cucumber'a devreder.
@Suite
@IncludeEngines("cucumber")
@SelectClasspathResource("features")
public class RunCucumberTest {}
