package com.examly.springapp.service;

import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;

import com.examly.springapp.model.Feedback;
import com.examly.springapp.model.FeedbackStatus;
import com.examly.springapp.repository.FeedbackRepository;

@Service
public class FeedbackServiceImpl implements FeedbackService {
@Autowired
private FeedbackRepository repository;

public Feedback submitFeedback(Feedback feedback) {
repository.save(feedback);
return feedback;
}

 


    
 
public List<Feedback> getFeedbackByUser(String Email) {
return repository.findByEmail(Email);
}

public List<Feedback> getAllFeedback() {
return repository.findAll();
}

public Page<Feedback> getAllFeedback(Pageable pageable) {
return repository.findAll(pageable);
}

public Optional<Feedback> updateFeedbackStatus(Long id, FeedbackStatus status) {
return repository.findById(id).map(feedback -> {
feedback.setStatus(status);
return repository.save(feedback);
});
}

public void deleteFeedback(Long id) {
repository.deleteById(id);
}

@Override
public long getTotalFeedbackCount() {
    return repository.countAll();
    }

    @Override
    public java.util.Map<String, Long> getStatusBreakdown() {
    java.util.Map<String, Long> map = new java.util.HashMap<>();
    for (Object[] row : repository.countByStatus()) {
    Object status = row[0];
    Object cnt = row[1];
    map.put(String.valueOf(status), cnt == null ? 0L : ((Number) cnt).longValue());
    }
    return map;
    }

    @Override
    public double getAverageRating() {
    Double val = repository.averageRating();
    return val == null ? 0.0 : val.doubleValue();
    }

    @Override
    public java.util.Map<String, Long> getCategoryDistribution() {
    java.util.Map<String, Long> map = new java.util.HashMap<>();
    for (Object[] row : repository.countByCategory()) {
    Object category = row[0];
    Object cnt = row[1];
    map.put(String.valueOf(category), cnt == null ? 0L : ((Number) cnt).longValue());
    }
    return map;
    }
    }
