package com.examly.springapp.service;

import java.util.List;
import java.util.Optional;

import com.examly.springapp.model.Feedback;
import com.examly.springapp.model.FeedbackStatus;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

public interface FeedbackService {
Feedback submitFeedback(Feedback feedback);

List<Feedback> getFeedbackByUser(String Email);
List<Feedback> getAllFeedback();
Page<Feedback> getAllFeedback(Pageable pageable);

Optional<Feedback> updateFeedbackStatus(Long id, FeedbackStatus status);

void deleteFeedback(Long id);

long getTotalFeedbackCount();

java.util.Map<String, Long> getStatusBreakdown();

double getAverageRating();

java.util.Map<String, Long> getCategoryDistribution();
}