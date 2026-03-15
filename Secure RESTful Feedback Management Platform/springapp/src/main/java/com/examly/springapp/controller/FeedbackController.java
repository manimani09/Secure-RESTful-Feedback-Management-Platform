package com.examly.springapp.controller;

import java.util.*;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.examly.springapp.model.Feedback;
import com.examly.springapp.service.FeedbackService;



@RestController
@RequestMapping("/api/feedback")
@CrossOrigin(origins = "https://8081-efbdcdbfadccafdfebaddecfeebcaaecda.premiumproject.examly.io")
public class FeedbackController {
    private final FeedbackService service;

    public FeedbackController(FeedbackService service) {
        this.service = service;
    }

    @PostMapping
    public ResponseEntity<Feedback> submitFeedback( @RequestBody Feedback feedback) {
        Feedback savedFeedback = service.submitFeedback(feedback);
        return new ResponseEntity<>(savedFeedback, HttpStatus.CREATED);
    }

   

    @GetMapping("user/{Email}")
    public ResponseEntity<List<Feedback>> getUserFeedback(@PathVariable String Email) {
        List<Feedback> feedbackList = service.getFeedbackByUser(Email);
        return ResponseEntity.ok(feedbackList);
    }
}
