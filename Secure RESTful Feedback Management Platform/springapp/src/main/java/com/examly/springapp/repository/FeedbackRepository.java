package com.examly.springapp.repository;

import com.examly.springapp.model.Feedback;
import java.util.*;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

public interface FeedbackRepository extends JpaRepository<Feedback, Long> {
    List<Feedback> findByEmail(String email);

    @Query("select count(f) from Feedback f")
    long countAll();

    @Query("select f.status as status, count(f) as cnt from Feedback f group by f.status")
    List<Object[]> countByStatus();

    @Query("select avg(f.rating) from Feedback f")
    Double averageRating();

    @Query("select coalesce(f.category, 'Uncategorized') as cat, count(f) as cnt from Feedback f group by f.category")
    List<Object[]> countByCategory();
}
