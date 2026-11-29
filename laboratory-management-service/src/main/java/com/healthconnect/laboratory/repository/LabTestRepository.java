package com.healthconnect.laboratory.repository;

import com.healthconnect.laboratory.model.LabTest;
import org.springframework.data.jpa.repository.JpaRepository;

public interface LabTestRepository extends JpaRepository<LabTest, Long> {

}