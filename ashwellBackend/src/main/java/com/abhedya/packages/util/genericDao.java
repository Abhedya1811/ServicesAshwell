package com.abhedya.packages.util;

import java.util.ArrayList;
import java.util.List;
import java.util.Map;

import org.springframework.stereotype.Component;

import jakarta.annotation.PostConstruct;
import jakarta.persistence.EntityManager;
import jakarta.persistence.PersistenceContext;
import jakarta.persistence.criteria.CriteriaBuilder;
import jakarta.persistence.criteria.CriteriaQuery;
import jakarta.persistence.criteria.Predicate;
import jakarta.persistence.criteria.Root;

@Component
public class genericDao {

    private static genericDao instance;

    @PersistenceContext
    private EntityManager entityManager;

    @PostConstruct
    public void init() {
        instance = this;
    }

    // static accessor so entities can call it
    public static genericDao getInstance() {
        return instance;
    }

    public Long getNextKey(Class<?> entityClass,
                           String keyColumnName,
                           Map<String, Object> parameters) {

        CriteriaBuilder cb = entityManager.getCriteriaBuilder();
        CriteriaQuery<Long> cq = cb.createQuery(Long.class);

        Root<?> root = cq.from(entityClass);

        // SELECT MAX(column)
        cq.select(cb.coalesce(cb.max(root.get(keyColumnName)), 0L));

        // WHERE clause
        if (parameters != null && !parameters.isEmpty()) {
            List<Predicate> predicates = new ArrayList<>();

            parameters.forEach((key, value) -> {
                predicates.add(cb.equal(root.get(key), value));
            });

            cq.where(predicates.toArray(new Predicate[0]));
        }

        Long maxVal = entityManager.createQuery(cq).getSingleResult();
        return maxVal + 1;
    }
    
}
