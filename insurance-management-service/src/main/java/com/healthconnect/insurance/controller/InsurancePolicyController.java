package com.healthconnect.insurance.controller;

import com.healthconnect.insurance.model.InsurancePolicy;
import com.healthconnect.insurance.repository.InsurancePolicyRepository;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/insurance-policies")
public class InsurancePolicyController {

    private final InsurancePolicyRepository repository;

    public InsurancePolicyController(
            InsurancePolicyRepository repository) {
        this.repository = repository;
    }

    @GetMapping
    public List<InsurancePolicy> getAllPolicies() {
        return repository.findAll();
    }

    @GetMapping("/{id}")
    public ResponseEntity<InsurancePolicy> getPolicyById(
            @PathVariable Long id) {

        return repository.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping
    public InsurancePolicy createPolicy(
            @RequestBody InsurancePolicy policy) {

        policy.setId(null);
        return repository.save(policy);
    }

    @PutMapping("/{id}")
    public ResponseEntity<InsurancePolicy> updatePolicy(
            @PathVariable Long id,
            @RequestBody InsurancePolicy policy) {

        return repository.findById(id)
                .map(existing -> {
                    policy.setId(id);
                    return ResponseEntity.ok(repository.save(policy));
                })
                .orElse(ResponseEntity.notFound().build());
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deletePolicy(@PathVariable Long id) {

        if (!repository.existsById(id)) {
            return ResponseEntity.notFound().build();
        }

        repository.deleteById(id);

        return ResponseEntity.noContent().build();
    }
}