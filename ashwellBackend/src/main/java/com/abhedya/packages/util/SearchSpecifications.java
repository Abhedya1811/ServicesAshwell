package com.abhedya.packages.util;

import org.springframework.data.jpa.domain.Specification;

public final class SearchSpecifications {

    private SearchSpecifications() {}

    public static <T> Specification<T> bySearchTemplate(SearchTemplate template) {
        return new SearchSpecification<T>().build(template);
    }
}

