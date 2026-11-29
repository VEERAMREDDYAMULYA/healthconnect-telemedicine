package com.healthconnect.insurance.controller;

import com.healthconnect.insurance.model.InsuranceClaim;
import com.healthconnect.insurance.repository.InsuranceClaimRepository;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/insurance-claims")
public class InsuranceClaimController {

    private final InsuranceClaimRepository repository;

    public InsuranceClaimController(
            InsuranceClaimRepository repository) {
        this.repository = repository;
    }

    @GetMapping
    public List<InsuranceClaim> getAllClaims() {
        return repository.findAll();
    }

    @GetMapping("/{id}")
    public ResponseEntity<InsuranceClaim> getClaimById(
            @PathVariable Long id) {

        return repository.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping
    public InsuranceClaim createClaim(
            @RequestBody InsuranceClaim claim) {

        claim.setId(null);
        return repository.save(claim);
    }

    @PutMapping("/{id}")
    public ResponseEntity<InsuranceClaim> updateClaim(
            @PathVariable Long id,
            @RequestBody InsuranceClaim claim) {

        return repository.findById(id)
                .map(existing -> {
                    claim.setId(id);
                    return ResponseEntity.ok(repository.save(claim));
                })
                .orElse(ResponseEntity.notFound().build());
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteClaim(@PathVariable Long id) {

        if (!repository.existsById(id)) {
            return ResponseEntity.notFound().build();
        }

        repository.deleteById(id);

        return ResponseEntity.noContent().build();
    }
}