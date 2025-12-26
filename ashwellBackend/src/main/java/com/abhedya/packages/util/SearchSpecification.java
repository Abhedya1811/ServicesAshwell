package com.abhedya.packages.util;

import org.springframework.data.jpa.domain.Specification;

import jakarta.persistence.criteria.Path;
import jakarta.persistence.criteria.Predicate;
import java.util.ArrayList;
import java.util.List;

public class SearchSpecification<T> {

    public Specification<T> build(SearchTemplate template) {

        return (root, query, cb) -> {

            List<Predicate> predicates = new ArrayList<>();

            for (Restriction r : template.getCriteria()) {

                Path<?> path = root;
                for (String part : r.getField().split("\\.")) {
                    path = path.get(part);
                }

                switch (r.getMode()) {

                    case EQUALS:
                        predicates.add(cb.equal(path, r.getValue()));
                        break;

                    case LIKE:
                        predicates.add(
                            cb.like(
                                cb.lower(path.as(String.class)),
                                "%" + r.getValue().toString().toLowerCase() + "%"
                            )
                        );
                        break;

                    case GREATER_THAN:
                        predicates.add(
                            cb.greaterThan(path.as(Comparable.class),
                                    (Comparable) r.getValue())
                        );
                        break;

                    case LESS_THAN:
                        predicates.add(
                            cb.lessThan(path.as(Comparable.class),
                                    (Comparable) r.getValue())
                        );
                        break;
                }
            }

            return cb.and(predicates.toArray(new Predicate[0]));
        };
    }
    

}
