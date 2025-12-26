package com.abhedya.packages.util;

import java.util.ArrayList;
import java.util.List;

public class SearchTemplate {

    private SearchMode searchMode = SearchMode.EQUALS;
    private final List<Restriction> criteria = new ArrayList<>();

    public SearchTemplate setSearchMode(SearchMode searchMode) {
        this.searchMode = searchMode;
        return this;
    }

    public void addCriterion(Restriction restriction) {
        if (restriction != null && restriction.getValue() != null) {
            criteria.add(restriction);
        }
    }

    public List<Restriction> getCriteria() {
        return criteria;
    }

    public SearchMode getSearchMode() {
        return searchMode;
    }
}

