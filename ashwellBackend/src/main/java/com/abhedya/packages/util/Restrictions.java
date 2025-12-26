package com.abhedya.packages.util;

public final class Restrictions {

    private Restrictions() {}

    public static Restriction eq(String field, Object value) {
        return new Restriction(field, value, SearchMode.EQUALS);
    }

    public static Restriction like(String field, Object value) {
        return new Restriction(field, value, SearchMode.LIKE);
    }

    public static Restriction gt(String field, Object value) {
        return new Restriction(field, value, SearchMode.GREATER_THAN);
    }

    public static Restriction lt(String field, Object value) {
        return new Restriction(field, value, SearchMode.LESS_THAN);
    }
}
