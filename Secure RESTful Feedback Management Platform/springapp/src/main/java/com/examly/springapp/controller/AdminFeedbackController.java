package com.examly.springapp.controller;

import java.util.*;
import com.examly.springapp.model.Feedback;
import com.examly.springapp.model.FeedbackStatus;
import com.examly.springapp.repository.FeedbackRepository;
import com.examly.springapp.service.FeedbackService;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.web.PageableDefault;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/admin/feedback")
@CrossOrigin(origins = "https://8081-efbdcdbfadccafdfebaddecfeebcaaecda.premiumproject.examly.io")
public class AdminFeedbackController {
private final FeedbackService service;

public AdminFeedbackController(FeedbackService service) {
this.service = service;
}

@Autowired
private FeedbackRepository repository;

public static class StatusUpdateRequest {
private FeedbackStatus status;

public StatusUpdateRequest(){};
public FeedbackStatus getStatus() {
return status;
}

public void setStatus(FeedbackStatus status) {
this.status = status;
}
}

@GetMapping
public ResponseEntity<List<Feedback>> getAllFeedback() {
return ResponseEntity.ok(service.getAllFeedback());
}

@GetMapping("/page")
public ResponseEntity<Page<Feedback>> getAllFeedbackPage(
@PageableDefault(size = 10, sort = "createdAt", direction = org.springframework.data.domain.Sort.Direction.DESC)
Pageable pageable) {
return ResponseEntity.ok(service.getAllFeedback(pageable));
}

@PutMapping("/{id}/status")
public ResponseEntity<Feedback> updateStatus(@PathVariable Long id, @RequestBody StatusUpdateRequest request) {
    return service.updateFeedbackStatus(id, request.getStatus())
    .map(ResponseEntity::ok)
    .orElse(ResponseEntity.notFound().build());
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteFeedback(@PathVariable Long id) {
    service.deleteFeedback(id);
    return ResponseEntity.noContent().build();
    }

    @GetMapping("/metrics")
    public ResponseEntity<Map<String, Object>> getMetrics() {
    Map<String, Object> resp = new HashMap<>();
    long total = service.getTotalFeedbackCount();
    Map<String, Long> byStatus = service.getStatusBreakdown();
    double avgRating = service.getAverageRating();
    Map<String, Long> byCategory = service.getCategoryDistribution();
    Map<String, Long> frStatus = new HashMap<>();
    frStatus.put("Pending", byStatus.getOrDefault("PENDING", 0L));
    frStatus.put("Approved", byStatus.getOrDefault("APPROVED", 0L));
    frStatus.put("Rejected", byStatus.getOrDefault("REJECTED", 0L));

    resp.put("total", total);
    resp.put("statusBreakdown", frStatus);
    resp.put("pendingCount", frStatus.getOrDefault("Pending", 0L));
    resp.put("averageRating", avgRating);
    resp.put("categoryDistribution", byCategory);
    return ResponseEntity.ok(resp);
    }
    }
