package com.abhedya.packages.util;

public class Restriction {

    private final String field;
    private final Object value;
    private final SearchMode mode;

    public Restriction(String field, Object value, SearchMode mode) {
        this.field = field;
        this.value = value;
        this.mode = mode;
    }

    public String getField() {
        return field;
    }

    public Object getValue() {
        return value;
    }

    public SearchMode getMode() {
        return mode;
    }
}

