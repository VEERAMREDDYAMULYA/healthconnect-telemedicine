package com.healthconnect.laboratory.controller;

import com.healthconnect.laboratory.model.LabOrder;
import com.healthconnect.laboratory.repository.LabOrderRepository;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/lab-orders")
public class LabOrderController {

    private final LabOrderRepository repository;

    public LabOrderController(LabOrderRepository repository) {
        this.repository = repository;
    }

    @GetMapping
    public List<LabOrder> getAllOrders() {
        return repository.findAll();
    }

    @GetMapping("/{id}")
    public ResponseEntity<LabOrder> getOrderById(@PathVariable Long id) {
        return repository.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping
    public LabOrder createOrder(@RequestBody LabOrder labOrder) {
        labOrder.setId(null);
        return repository.save(labOrder);
    }

    @PutMapping("/{id}")
    public ResponseEntity<LabOrder> updateOrder(
            @PathVariable Long id,
            @RequestBody LabOrder labOrder) {

        return repository.findById(id)
                .map(existing -> {
                    labOrder.setId(id);
                    return ResponseEntity.ok(repository.save(labOrder));
                })
                .orElse(ResponseEntity.notFound().build());
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteOrder(@PathVariable Long id) {

        if (!repository.existsById(id)) {
            return ResponseEntity.notFound().build();
        }

        repository.deleteById(id);

        return ResponseEntity.noContent().build();
    }
}