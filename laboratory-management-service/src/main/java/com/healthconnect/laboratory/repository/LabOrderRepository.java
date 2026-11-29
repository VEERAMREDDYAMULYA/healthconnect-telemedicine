package com.healthconnect.laboratory.repository;

import com.healthconnect.laboratory.model.LabOrder;
import org.springframework.data.jpa.repository.JpaRepository;

public interface LabOrderRepository extends JpaRepository<LabOrder, Long> {

}