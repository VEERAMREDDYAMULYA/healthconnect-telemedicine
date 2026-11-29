
package com.healthconnect.insurance.controller;

import com.healthconnect.insurance.model.InsuranceProvider;
import com.healthconnect.insurance.repository.InsuranceProviderRepository;

import jakarta.validation.Valid;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/insurance-providers")
public class InsuranceProviderController {

    private final InsuranceProviderRepository repository;

    public InsuranceProviderController(InsuranceProviderRepository repository) {
        this.repository = repository;
    }

    // Get all providers
    @GetMapping
    public List<InsuranceProvider> getAllProviders() {
        return repository.findAll();
    }

    // Get provider by ID
    @GetMapping("/{id}")
    public ResponseEntity<InsuranceProvider> getProviderById(
            @PathVariable Long id) {

        return repository.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    // Create provider
    @PostMapping
    public InsuranceProvider createProvider(
            @Valid @RequestBody InsuranceProvider provider) {

        provider.setId(null);
        return repository.save(provider);
    }

    // Update provider
    @PutMapping("/{id}")
    public ResponseEntity<InsuranceProvider> updateProvider(
            @PathVariable Long id,
            @Valid @RequestBody InsuranceProvider provider) {

        if (!repository.existsById(id)) {
            return ResponseEntity.notFound().build();
        }

        provider.setId(id);
        return ResponseEntity.ok(repository.save(provider));
    }

    // Delete provider
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteProvider(@PathVariable Long id) {

        if (!repository.existsById(id)) {
            return ResponseEntity.notFound().build();
        }

        repository.deleteById(id);
        return ResponseEntity.noContent().build();
    }
}
