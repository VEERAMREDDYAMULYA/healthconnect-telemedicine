package com.healthconnect.laboratory.controller;

import com.healthconnect.laboratory.model.LabTest;
import com.healthconnect.laboratory.repository.LabTestRepository;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/lab-tests")
public class LabTestController {

    private final LabTestRepository repository;

    public LabTestController(LabTestRepository repository) {
        this.repository = repository;
    }

    @GetMapping
    public List<LabTest> getAllTests() {
        return repository.findAll();
    }

    @GetMapping("/{id}")
    public ResponseEntity<LabTest> getTestById(@PathVariable Long id) {
        return repository.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping
    public LabTest createTest(@RequestBody LabTest labTest) {
        labTest.setId(null);
        return repository.save(labTest);
    }

    @PutMapping("/{id}")
    public ResponseEntity<LabTest> updateTest(
            @PathVariable Long id,
            @RequestBody LabTest labTest) {

        return repository.findById(id)
                .map(existing -> {
                    labTest.setId(id);
                    return ResponseEntity.ok(repository.save(labTest));
                })
                .orElse(ResponseEntity.notFound().build());
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteTest(@PathVariable Long id) {

        if (!repository.existsById(id)) {
            return ResponseEntity.notFound().build();
        }

        repository.deleteById(id);

        return ResponseEntity.noContent().build();
    }
}